const express = require('express');
const router = express.Router();
const { 
  getAllPatients, 
  getPatient, 
  createPatient, 
  updatePatient, 
  deletePatient 
} = require('../controllers/patientController');
const { authenticateToken } = require('../middleware/auth');

// Apply authentication middleware to all routes
router.use(authenticateToken);

// GET /api/patients - Get all patients for the authenticated user
router.get('/', getAllPatients);

// GET /api/patients/:id - Get a single patient by ID
router.get('/:id', getPatient);

// POST /api/patients - Create a new patient
router.post('/', createPatient);

// PUT /api/patients/:id - Update a patient
router.put('/:id', updatePatient);

// DELETE /api/patients/:id - Delete a patient
router.delete('/:id', deletePatient);

module.exports = router;
