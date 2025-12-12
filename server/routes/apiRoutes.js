const express = require('express');
const router = express.Router();
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');
const { dashboard } = require('../controllers/dashboardController');
const { calculateRisk } = require('../controllers/insightController');
const { cashflowForecast, projectProgress } = require('../controllers/insightExtraController');
const financeController = require('../controllers/financeController');
const financeRoutes = require('./financeRoutes');

router.get('/dashboard', authMiddleware, dashboard);
router.get('/insights/risk/:projectId', authMiddleware, calculateRisk);
router.get('/insights/cashflow', authMiddleware, cashflowForecast);
router.get('/insights/progress/:projectId', authMiddleware, projectProgress);

// Finance module routes
router.use('/finance', financeRoutes);

// Admin routes
const adminRoutes = require('./adminRoutes');
router.use('/admin', adminRoutes);

// finance
router.get('/finance/accounts', authMiddleware, roleCheck(['Finance Manager','Admin']), financeController.listAccounts);

module.exports = router;