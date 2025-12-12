const { getDb } = require('../config/db');

// Accounts CRUD
async function listAccounts(req, res){
  const db = getDb();
  const accounts = await db('accounts').select('*');
  res.json({ accounts });
}

async function createAccount(req, res){
  const db = getDb();
  const { code, name, type } = req.body;
  if(!code || !name) return res.status(400).json({ error: 'Missing fields' });
  let inserted;
  try{
    inserted = await db('accounts').insert({ code, name, type }).returning('id');
  }catch(e){
    // sqlite3 may not support returning
    inserted = await db('accounts').insert({ code, name, type });
  }
  const id = Array.isArray(inserted) ? (typeof inserted[0] === 'object' ? (inserted[0].id || inserted[0]) : inserted[0]) : inserted;
  res.json({ id });
}

async function getAccount(req, res){
  const db = getDb();
  const id = Number(req.params.id);
  const acc = await db('accounts').where({ id }).first();
  if(!acc) return res.status(404).json({ error: 'Not found' });
  res.json({ account: acc });
}

async function updateAccount(req, res){
  const db = getDb();
  const id = Number(req.params.id);
  await db('accounts').where({ id }).update(req.body);
  res.json({ ok: true });
}

async function deleteAccount(req, res){
  const db = getDb();
  const id = Number(req.params.id);
  await db('accounts').where({ id }).del();
  res.json({ ok: true });
}

// Journal entries
async function createJournalEntry(req, res){
  const db = getDb();
  const { entries, description, entry_date } = req.body; // entries: [{account_id, debit, credit}]
  if(!Array.isArray(entries) || entries.length === 0) return res.status(400).json({ error: 'No entries' });
  const trx = await db.transaction();
  try{
    for(const e of entries){
      await trx('journal_entries').insert({ account_id: e.account_id, debit: e.debit || 0, credit: e.credit || 0, description, entry_date, status: 'pending' });
    }
    await trx.commit();
    res.json({ ok: true });
  }catch(err){
    await trx.rollback();
    res.status(500).json({ error: 'Failed to create' });
  }
}

async function approveJournalEntry(req, res){
  const db = getDb();
  const id = Number(req.params.id);
  await db('journal_entries').where({ id }).update({ status: 'approved' });
  const entry = await db('journal_entries').where({ id }).first();
  if(entry){
    if(Number(entry.debit) > 0){
      await db('accounts').where({ id: entry.account_id }).increment('balance', Number(entry.debit));
    }
    if(Number(entry.credit) > 0){
      await db('accounts').where({ id: entry.account_id }).decrement('balance', Number(entry.credit));
    }
  }
  res.json({ ok: true });
}

// Invoices
async function createInvoice(req, res){
  const db = getDb();
  const { project_id, number, amount, currency, due_date } = req.body;
  let inserted;
  try{
    inserted = await db('invoices').insert({ project_id, number, amount, currency, due_date, status: 'pending' }).returning('id');
  }catch(e){
    inserted = await db('invoices').insert({ project_id, number, amount, currency, due_date, status: 'pending' });
  }
  const id = Array.isArray(inserted) ? (typeof inserted[0] === 'object' ? (inserted[0].id || inserted[0]) : inserted[0]) : inserted;
  res.json({ id });
}

async function listInvoices(req, res){
  const db = getDb();
  const invoices = await db('invoices').select('*');
  res.json({ invoices });
}

// Payments
async function createPayment(req, res){
  const db = getDb();
  const { invoice_id, amount, currency, paid_at } = req.body;
  let inserted;
  try{
    inserted = await db('payments').insert({ invoice_id, amount, currency, paid_at }).returning('id');
  }catch(e){
    inserted = await db('payments').insert({ invoice_id, amount, currency, paid_at });
  }
  const id = Array.isArray(inserted) ? (typeof inserted[0] === 'object' ? (inserted[0].id || inserted[0]) : inserted[0]) : inserted;
  const invoice = await db('invoices').where({ id: invoice_id }).first();
  if(invoice){
    const totalPaid = await db('payments').where({ invoice_id }).sum('amount as total').first();
    if(Number(totalPaid.total) >= Number(invoice.amount)){
      await db('invoices').where({ id: invoice_id }).update({ status: 'paid' });
    }
  }
  res.json({ id });
}

// Exchange rates
async function createExchangeRate(req, res){
  const db = getDb();
  const { base_currency, target_currency, rate, date } = req.body;
  let inserted;
  try{
    inserted = await db('exchange_rates').insert({ base_currency, target_currency, rate, date }).returning('id');
  }catch(e){
    inserted = await db('exchange_rates').insert({ base_currency, target_currency, rate, date });
  }
  const id = Array.isArray(inserted) ? (typeof inserted[0] === 'object' ? (inserted[0].id || inserted[0]) : inserted[0]) : inserted;
  res.json({ id });
}

async function listExchangeRates(req, res){
  const db = getDb();
  const rows = await db('exchange_rates').select('*').orderBy('date','desc');
  res.json({ rates: rows });
}

// Simple financial statements (very simplified)
async function balanceSheet(req, res){
  const db = getDb();
  const assets = await db('accounts').where({ type: 'asset' }).sum('balance as total').first();
  const liabilities = await db('accounts').where({ type: 'liability' }).sum('balance as total').first();
  res.json({ assets: Number(assets.total||0), liabilities: Number(liabilities.total||0), equity: Number((assets.total||0) - (liabilities.total||0)) });
}

async function profitAndLoss(req, res){
  const db = getDb();
  const revenue = await db('accounts').where({ type: 'revenue' }).sum('balance as total').first();
  const expenses = await db('accounts').where({ type: 'expense' }).sum('balance as total').first();
  res.json({ revenue: Number(revenue.total||0), expenses: Number(expenses.total||0), profit: Number((revenue.total||0) - (expenses.total||0)) });
}

async function cashFlow(req, res){
  const db = getDb();
  const rows = await db('payments').select(db.raw("date_trunc('month', paid_at) as month, sum(amount) as total")).whereNotNull('paid_at').groupBy('month').orderBy('month','desc').limit(12);
  res.json({ cashflow: rows });
}

module.exports = {
  listAccounts, createAccount, getAccount, updateAccount, deleteAccount,
  createJournalEntry, approveJournalEntry,
  createInvoice, listInvoices, createPayment,
  createExchangeRate, listExchangeRates,
  balanceSheet, profitAndLoss, cashFlow
};
