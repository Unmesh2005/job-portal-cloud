const db = require('./db');

const createTables = async () => {
    const usersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) CHECK (role IN ('seeker', 'recruiter')) NOT NULL,
      skills TEXT,
      resume_url TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

    const jobsTable = `
    CREATE TABLE IF NOT EXISTS jobs (
      id SERIAL PRIMARY KEY,
      recruiter_id INTEGER REFERENCES users(id),
      title VARCHAR(255) NOT NULL,
      description TEXT NOT NULL,
      skills TEXT,
      salary VARCHAR(100),
      location VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

    const applicationsTable = `
    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      job_id INTEGER REFERENCES jobs(id),
      applicant_id INTEGER REFERENCES users(id),
      resume_url TEXT,
      status VARCHAR(50) DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

    try {
        await db.query(usersTable);
        await db.query(jobsTable);
        await db.query(applicationsTable);
        console.log('Tables created successfully');
    } catch (err) {
        console.error('Error creating tables', err);
    }
};

module.exports = createTables;
