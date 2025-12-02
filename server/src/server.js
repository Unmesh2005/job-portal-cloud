const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const createTables = require('./config/schema');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', require('./routes/authRoutes'));
app.use('/jobs', require('./routes/jobRoutes'));
app.use('/applications', require('./routes/applicationRoutes'));
app.use('/upload', require('./routes/uploadRoutes'));

// Initialize DB
createTables();

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
