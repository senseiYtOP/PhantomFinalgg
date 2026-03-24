const express = require('express');
const app = express();

app.use(express.json());

// This will hold your bot's settings in memory
let botSettings = {
    prefix: "!",
    welcome: true,
    status: "Online"
};

// ONLY API ROUTES HERE
app.get('/api/settings', (req, res) => {
    res.status(200).json(botSettings);
});

app.post('/api/settings', (req, res) => {
    botSettings = { ...botSettings, ...req.body };
    res.status(200).json({ success: true, message: "Settings Updated" });
});

// DO NOT add an app.get('/') here. 
// Leaving it empty allows Vercel to show your index.html instead.

module.exports = app;