import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB URI
const mongoURI = 'mongodb+srv://rene:red@cluster0.d5sorgc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

// Mongoose schema
const phoneSchema = new mongoose.Schema({
  number: String,
  submittedAt: { type: Date, default: Date.now }
});
const Phone = mongoose.model('WhatsappConsent', phoneSchema);

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname, 'public')));

// Handle form POST
app.post('/submit', async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({ message: 'Phone number is required' });
  }

  try {
    const newEntry = new Phone({ number: phone });
    await newEntry.save();
    res.json({ message: 'Done' });
  } catch (error) {
    res.status(500).json({ message: 'Database error', error });
  }
});

// Connect to MongoDB and start server
mongoose.connect(mongoURI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => console.error('MongoDB connection failed:', err));
