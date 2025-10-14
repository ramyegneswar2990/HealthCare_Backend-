const express = require('express');
const router = express.Router();
const { 
  assignDoctorToPatient, 
  getAllMappings, 
  getDoctorsForPatient,
  removeDoctorFromPatient
} = require('../controllers/mappingController');
const { authenticateToken } = require('../middleware/auth');

// Apply authentication middleware to all routes
router.use(authenticateToken);

// POST /api/mappings - Assign a doctor to a patient
router.post('/', assignDoctorToPatient);

// GET /api/mappings - Get all patient-doctor mappings
router.get('/', getAllMappings);

// GET /api/mappings/:patientId - Get all doctors for a specific patient
router.get('/:patientId', getDoctorsForPatient);

// DELETE /api/mappings/:id - Remove a doctor from a patient
router.delete('/:id', removeDoctorFromPatient);

module.exports = router;
