const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const url = 'mongodb://localhost:27017/mydatabase';

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error: '));
db.once('open', () => console.log('Connected to MongoDB successfully'));

// MongoDB Schema
const Schema = mongoose.Schema;
const dataSchema = new Schema({
    name: { type: String, required: true },
    no_tlp: { type: String, required: true },
    keluhan: { type: String, required: false },
    currentDate: { type: String, required: true }
});
const Data = mongoose.model('Data', dataSchema);

app.post('/submit', async (req, res) => {
    try {
        console.log(req.body); // Log the request body
        const { name, no_tlp, keluhan, currentDate } = req.body;

        // Basic validation
        if (!name || !no_tlp || !currentDate) {
            return res.status(400).json({ error: 'Name, No Telephone, and Date are required' });
        }

        const newData = new Data({ name, no_tlp, keluhan, currentDate });
        await newData.save();

        res.json({ message: 'Data saved successfully' });
    } catch (err) {
        console.error(err); // Log the error
        res.status(400).json({ error: err.message });
    }
});

app.get('/api/users', async (req, res) => {
    try {
        const users = await Data.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await Data.findByIdAndDelete(id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
