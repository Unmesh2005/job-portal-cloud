const express = require('express');
const router = express.Router();
const { getPresignedUrl } = require('../controllers/uploadController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/presigned-url', authMiddleware, getPresignedUrl);

module.exports = router;
