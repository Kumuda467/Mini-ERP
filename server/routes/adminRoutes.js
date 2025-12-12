const express = require('express');
const router = express.Router();
const { authMiddleware, roleCheck } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');

router.get('/users', authMiddleware, roleCheck(['Admin']), adminController.listUsers);
router.get('/roles', authMiddleware, roleCheck(['Admin']), adminController.listRoles);
router.put('/users/:id', authMiddleware, roleCheck(['Admin']), adminController.updateUser);
router.delete('/users/:id', authMiddleware, roleCheck(['Admin']), adminController.deleteUser);
router.get('/audit_logs', authMiddleware, roleCheck(['Admin']), adminController.listAuditLogs);

module.exports = router;
