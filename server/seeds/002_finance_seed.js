exports.seed = async function(knex) {
  // insert some accounts
  const exists = await knex('accounts').where({ code: '1000'}).first();
  if(!exists){
    await knex('accounts').insert([{ code: '1000', name: 'Cash', type: 'asset', balance: 50000 },{ code: '2000', name: 'Accounts Payable', type: 'liability', balance: 0 },{ code: '4000', name: 'Revenue', type: 'revenue', balance: 10000 },{ code: '5000', name: 'Expenses', type: 'expense', balance: 2000 }]);
  }

  // vendors/customers sample
  const v = await knex('vendors').where({ name: 'Demo Vendor' }).first();
  if(!v) await knex('vendors').insert({ name: 'Demo Vendor', contact: 'vendor@example.com' });
  const c = await knex('customers').where({ name: 'Demo Customer' }).first();
  if(!c) await knex('customers').insert({ name: 'Demo Customer', contact: 'cust@example.com' });
};