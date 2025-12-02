const db = require('../config/db');

const applyForJob = async (req, res) => {
    const { job_id, resume_url } = req.body;
    const applicant_id = req.user.id;

    try {
        // Check if already applied
        const existing = await db.query(
            'SELECT * FROM applications WHERE job_id = $1 AND applicant_id = $2',
            [job_id, applicant_id]
        );

        if (existing.rows.length > 0) {
            return res.status(400).json({ error: 'You have already applied for this job' });
        }

        const newApplication = await db.query(
            'INSERT INTO applications (job_id, applicant_id, resume_url) VALUES ($1, $2, $3) RETURNING *',
            [job_id, applicant_id, resume_url]
        );
        res.status(201).json(newApplication.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getJobApplications = async (req, res) => {
    const { job_id } = req.params;
    const recruiter_id = req.user.id;

    try {
        // Verify job belongs to recruiter
        const job = await db.query('SELECT * FROM jobs WHERE id = $1 AND recruiter_id = $2', [job_id, recruiter_id]);
        if (job.rows.length === 0) {
            return res.status(403).json({ error: 'Access denied' });
        }

        const applications = await db.query(
            `SELECT a.*, u.name as applicant_name, u.email as applicant_email 
       FROM applications a 
       JOIN users u ON a.applicant_id = u.id 
       WHERE a.job_id = $1`,
            [job_id]
        );
        res.json(applications.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getMyApplications = async (req, res) => {
    const applicant_id = req.user.id;
    try {
        const applications = await db.query(
            `SELECT a.*, j.title as job_title, j.location as job_location 
       FROM applications a 
       JOIN jobs j ON a.job_id = j.id 
       WHERE a.applicant_id = $1`,
            [applicant_id]
        );
        res.json(applications.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const updateApplicationStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const recruiter_id = req.user.id;

    if (!['accepted', 'rejected', 'pending'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status' });
    }

    try {
        // Verify application belongs to a job owned by recruiter
        const application = await db.query(
            `SELECT a.* FROM applications a 
             JOIN jobs j ON a.job_id = j.id 
             WHERE a.id = $1 AND j.recruiter_id = $2`,
            [id, recruiter_id]
        );

        if (application.rows.length === 0) {
            return res.status(404).json({ error: 'Application not found or unauthorized' });
        }

        const updatedApplication = await db.query(
            'UPDATE applications SET status = $1 WHERE id = $2 RETURNING *',
            [status, id]
        );
        res.json(updatedApplication.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { applyForJob, getJobApplications, getMyApplications, updateApplicationStatus };
