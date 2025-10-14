const { Patient, Doctor, PatientDoctor } = require('../models');

// Assign a doctor to a patient
exports.assignDoctorToPatient = async (req, res) => {
  try {
    const { patientId, doctorId, notes } = req.body;

    // Check if patient exists and belongs to the user
    const patient = await Patient.findOne({
      where: { 
        id: patientId,
        userId: req.user.id 
      }
    });

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found or not authorized' });
    }

    // Check if doctor exists
    const doctor = await Doctor.findByPk(doctorId);
    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    // Check if mapping already exists
    const existingMapping = await PatientDoctor.findOne({
      where: {
        patientId,
        doctorId
      }
    });

    if (existingMapping) {
      return res.status(400).json({ error: 'This doctor is already assigned to the patient' });
    }

    // Create the mapping
    const mapping = await PatientDoctor.create({
      patientId,
      doctorId,
      assignedBy: req.user.id,
      notes: notes || null,
      status: 'active'
    });

    res.status(201).json({
      status: 'success',
      data: {
        mapping
      }
    });
  } catch (error) {
    console.error('Error assigning doctor to patient:', error);
    res.status(500).json({ 
      error: 'Error assigning doctor to patient', 
      details: error.message 
    });
  }
};

// Get all patient-doctor mappings
exports.getAllMappings = async (req, res) => {
  try {
    const mappings = await PatientDoctor.findAll({
      include: [
        {
          model: Patient,
          attributes: ['id', 'name', 'dateOfBirth']
        },
        {
          model: Doctor,
          attributes: ['id', 'name', 'specialization']
        }
      ],
      order: [['assignedDate', 'DESC']]
    });

    res.status(200).json({
      status: 'success',
      results: mappings.length,
      data: {
        mappings
      }
    });
  } catch (error) {
    console.error('Error fetching mappings:', error);
    res.status(500).json({ 
      error: 'Error fetching patient-doctor mappings', 
      details: error.message 
    });
  }
};

// Get all doctors for a specific patient
exports.getDoctorsForPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    // Check if patient exists and belongs to the user
    const patient = await Patient.findOne({
      where: { 
        id: patientId,
        userId: req.user.id 
      }
    });

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found or not authorized' });
    }

    const mappings = await PatientDoctor.findAll({
      where: { patientId },
      include: [
        {
          model: Doctor,
          attributes: ['id', 'name', 'specialization', 'qualification']
        }
      ],
      order: [['assignedDate', 'DESC']]
    });

    res.status(200).json({
      status: 'success',
      results: mappings.length,
      data: {
        mappings
      }
    });
  } catch (error) {
    console.error('Error fetching doctors for patient:', error);
    res.status(500).json({ 
      error: 'Error fetching doctors for patient', 
      details: error.message 
    });
  }
};

// Remove a doctor from a patient
exports.removeDoctorFromPatient = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the mapping
    const mapping = await PatientDoctor.findByPk(id, {
      include: [
        {
          model: Patient,
          where: { userId: req.user.id }
        }
      ]
    });

    if (!mapping) {
      return res.status(404).json({ 
        error: 'Mapping not found or not authorized' 
      });
    }

    // Delete the mapping
    await mapping.destroy();

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    console.error('Error removing doctor from patient:', error);
    res.status(500).json({ 
      error: 'Error removing doctor from patient', 
      details: error.message 
    });
  }
};
