const express = require('express');
const path = require('path');
const pool = require('./db/database.js');

const app = express();
const PORT = 3000;

// ── Middleware ──────────────────────────────────────────────

// Serve everything inside /public as static files
app.use(express.static(path.join(__dirname, 'public')));

// Parse incoming JSON request bodies
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────

// GET / → serve the index.html from the public folder
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /signup → accept the JSON object from the frontend
app.post('/signup', async (req, res) => {
    // Destructure the incoming JSON body
    const { name, surname, username } = req.body;

    // Basic validation
    if (!username) {
        return res.status(400).json({ error: 'Username is required' });
    }

    try {
        // Insert member into the database
        const result = await pool.query(
            'INSERT INTO members (mname, surname, username) VALUES ($1, $2, $3) RETURNING *',
            [name, surname, username]
        );

        // Respond with the newly created member
        res.status(201).json({
            message: 'Member created successfully',
            member: result.rows[0]
        });

    } catch (error) {
        console.error('Database error:', error);

        // Handle duplicate username error (PostgreSQL error code 23505)
        if (error.code === '23505') {
            return res.status(409).json({ error: 'Username already exists' });
        }

        res.status(500).json({ error: 'Internal server error' });
    }
});

// ── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});