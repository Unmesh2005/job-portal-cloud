const db = require('../config/db');

const createJob = async (req, res) => {
    const { title, description, skills, salary, location } = req.body;
    const recruiter_id = req.user.id;

    try {
        const newJob = await db.query(
            'INSERT INTO jobs (recruiter_id, title, description, skills, salary, location) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [recruiter_id, title, description, skills, salary, location]
        );
        res.status(201).json(newJob.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getAllJobs = async (req, res) => {
    const { search } = req.query;
    let query = 'SELECT * FROM jobs';
    let params = [];

    if (search) {
        query += ' WHERE title ILIKE $1 OR skills ILIKE $1 OR location ILIKE $1';
        params.push(`%${search}%`);
    }

    query += ' ORDER BY created_at DESC';

    try {
        const jobs = await db.query(query, params);
        res.json(jobs.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getJobById = async (req, res) => {
    const { id } = req.params;
    try {
        const job = await db.query('SELECT * FROM jobs WHERE id = $1', [id]);
        if (job.rows.length === 0) {
            return res.status(404).json({ error: 'Job not found' });
        }
        res.json(job.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const getMyJobs = async (req, res) => {
    const recruiter_id = req.user.id;
    try {
        const jobs = await db.query('SELECT * FROM jobs WHERE recruiter_id = $1 ORDER BY created_at DESC', [recruiter_id]);
        res.json(jobs.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const deleteJob = async (req, res) => {
    const { id } = req.params;
    const recruiter_id = req.user.id;

    try {
        const result = await db.query('DELETE FROM jobs WHERE id = $1 AND recruiter_id = $2 RETURNING *', [id, recruiter_id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Job not found or unauthorized' });
        }

        res.json({ message: 'Job deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

const updateJob = async (req, res) => {
    const { id } = req.params;
    const { title, description, skills, salary, location } = req.body;
    const recruiter_id = req.user.id;

    try {
        const result = await db.query(
            'UPDATE jobs SET title = $1, description = $2, skills = $3, salary = $4, location = $5 WHERE id = $6 AND recruiter_id = $7 RETURNING *',
            [title, description, skills, salary, location, id, recruiter_id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Job not found or unauthorized' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { createJob, getAllJobs, getJobById, getMyJobs, deleteJob, updateJob };
