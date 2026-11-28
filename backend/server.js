require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database Connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('MongoDB Error:', err));

// Test Route - Check karne ke liye
app.get('/', (req, res) => {
  res.send('Hospital Backend Chal Raha Hai!');
});

// Appointment ka Model - FIXED
const Appointment = mongoose.model('Appointment', new mongoose.Schema({
  patientName: String,
  name: String,
  doctor: String,
  date: String,
  time: String,
  phone: String
}));

// Appointment Save karne wala Route - FIXED
app.post('/api/appointments', async (req, res) => {
  try {
    const newAppointment = new Appointment({
      patientName: req.body.patientName || req.body.name,
      name: req.body.patientName || req.body.name,
      doctor: req.body.doctor,
      date: req.body.date,
      time: req.body.time,
      phone: req.body.phone
    });
    await newAppointment.save();
    // Ab hum pura appointment wapas bhej rahe hain taake App me dikh sake
    res.json({ message: 'Appointment Book Ho Gaya!', appointment: newAppointment });
  } catch (err) {
    res.json({ error: err.message });
  }
});

// Sari Appointments dekhne wala Route
app.get('/api/appointments', async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});