const express = require('express');
const router = express.Router();
const { createJob, getAllJobs, getJobById, getMyJobs, deleteJob, updateJob } = require('../controllers/jobController');
const { authMiddleware, authorizeRole } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, authorizeRole(['recruiter']), createJob);
router.get('/', getAllJobs);
router.get('/my-jobs', authMiddleware, authorizeRole(['recruiter']), getMyJobs);
router.get('/:id', getJobById);
router.put('/:id', authMiddleware, authorizeRole(['recruiter']), updateJob);
router.delete('/:id', authMiddleware, authorizeRole(['recruiter']), deleteJob);

module.exports = router;
