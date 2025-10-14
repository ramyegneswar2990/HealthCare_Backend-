const express = require('express');
const router = express.Router();
const { 
  getAllDoctors, 
  getDoctor, 
  createDoctor, 
  updateDoctor, 
  deleteDoctor 
} = require('../controllers/doctorController');
const { authenticateToken } = require('../middleware/auth');

// Apply authentication middleware to all routes
router.use(authenticateToken);

// GET /api/doctors - Get all doctors
router.get('/', getAllDoctors);

// GET /api/doctors/:id - Get a single doctor by ID
router.get('/:id', getDoctor);

// POST /api/doctors - Create a new doctor (admin only)
router.post('/', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only admins can create doctors' });
  }
  next();
}, createDoctor);

// PUT /api/doctors/:id - Update a doctor
router.put('/:id', updateDoctor);

// DELETE /api/doctors/:id - Delete a doctor (admin only)
router.delete('/:id', (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Only admins can delete doctors' });
  }
  next();
}, deleteDoctor);

module.exports = router;
