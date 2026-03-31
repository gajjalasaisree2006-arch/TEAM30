const express = require('express');
const reportController = require('../controllers/reportController');
const pdfController = require('../controllers/pdfController');
const { authMiddleware, checkRole, checkBranchAccess, setScopedBranch } = require('../middleware/auth');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);
router.use(setScopedBranch);

router.post('/entries', checkBranchAccess, reportController.saveEntry);
router.post('/save', checkBranchAccess, reportController.saveEntry);

router.get('/weekly', checkBranchAccess, reportController.getWeeklyEntries);

router.get('/entries/:section', checkBranchAccess, (req, res, next) => {
  req.query.section = req.params.section;
  next();
}, reportController.getSection);
router.get('/section', checkBranchAccess, reportController.getSection);

router.get('/combined', checkRole(['Admin']), reportController.getCombinedReport);
router.get('/all-branches', checkRole(['Admin']), reportController.getCombinedReport);

router.get('/pdf', checkRole(['Admin', 'Coordinator', 'Faculty']), checkBranchAccess, pdfController.generatePDF);
router.get('/generate-pdf', checkRole(['Admin', 'Coordinator', 'Faculty']), checkBranchAccess, pdfController.generatePDF);

router.delete('/entries', checkBranchAccess, reportController.deleteEntry);
router.delete('/delete', checkBranchAccess, reportController.deleteEntry);

module.exports = router;
