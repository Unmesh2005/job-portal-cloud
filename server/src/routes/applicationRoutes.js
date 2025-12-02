const express = require('express');
const router = express.Router();
const { applyForJob, getJobApplications, getMyApplications, updateApplicationStatus } = require('../controllers/applicationController');
const { authMiddleware, authorizeRole } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, authorizeRole(['seeker']), applyForJob);
router.get('/my-applications', authMiddleware, authorizeRole(['seeker']), getMyApplications);
router.get('/job/:job_id', authMiddleware, authorizeRole(['recruiter']), getJobApplications);
router.put('/:id/status', authMiddleware, authorizeRole(['recruiter']), updateApplicationStatus);

module.exports = router;
