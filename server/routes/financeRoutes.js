const express = require('express');
const router = express.Router();
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');
const financeController = require('../controllers/financeController');

// Accounts
router.get('/accounts', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.listAccounts);
router.post('/accounts', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.createAccount);
router.get('/accounts/:id', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.getAccount);
router.put('/accounts/:id', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.updateAccount);
router.delete('/accounts/:id', authMiddleware, roleCheck(['Admin']), financeController.deleteAccount);

// Journal entries
router.post('/journal_entries', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.createJournalEntry);
router.post('/journal_entries/:id/approve', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.approveJournalEntry);

// Invoices / Payments
router.post('/invoices', authMiddleware, roleCheck(['Finance Manager','Admin','Project Manager']), financeController.createInvoice);
router.get('/invoices', authMiddleware, financeController.listInvoices);
router.post('/payments', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.createPayment);

// Exchange rates
router.post('/exchange_rates', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.createExchangeRate);
router.get('/exchange_rates', authMiddleware, financeController.listExchangeRates);

// Financial statements
router.get('/financials/balance_sheet', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.balanceSheet);
router.get('/financials/pandl', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.profitAndLoss);
router.get('/financials/cashflow', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.cashFlow);

module.exports = router;
