const { Patient, PatientDoctor, Doctor } = require('../models');

// Get all patients for the authenticated user
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll({
      where: { userId: req.user.id },
      attributes: { exclude: ['userId'] },
      order: [['createdAt', 'DESC']]
    });

    res.status(200).json({
      status: 'success',
      results: patients.length,
      data: {
        patients
      }
    });
  } catch (error) {
    console.error('Error fetching patients:', error);
    res.status(500).json({ error: 'Error fetching patients', details: error.message });
  }
};

// Get a single patient by ID
exports.getPatient = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      },
      include: [
        {
          model: Doctor,
          as: 'Doctors',
          through: { attributes: [] } // Exclude join table attributes
        }
      ],
      attributes: { exclude: ['userId'] }
    });

    if (!patient) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    res.status(200).json({
      status: 'success',
      data: {
        patient
      }
    });
  } catch (error) {
    console.error('Error fetching patient:', error);
    res.status(500).json({ error: 'Error fetching patient', details: error.message });
  }
};

// Create a new patient
exports.createPatient = async (req, res) => {
  try {
    const patientData = {
      ...req.body,
      userId: req.user.id
    };

    const patient = await Patient.create(patientData);

    // Remove userId from response
    const patientResponse = patient.toJSON();
    delete patientResponse.userId;

    res.status(201).json({
      status: 'success',
      data: {
        patient: patientResponse
      }
    });
  } catch (error) {
    console.error('Error creating patient:', error);
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: error.errors.map(e => e.message) 
      });
    }
    res.status(500).json({ error: 'Error creating patient', details: error.message });
  }
};

// Update a patient
exports.updatePatient = async (req, res) => {
  try {
    const [updated] = await Patient.update(req.body, {
      where: { 
        id: req.params.id,
        userId: req.user.id 
      },
      returning: true,
      individualHooks: true
    });

    if (!updated) {
      return res.status(404).json({ error: 'Patient not found or not authorized' });
    }

    const updatedPatient = await Patient.findByPk(req.params.id, {
      attributes: { exclude: ['userId'] }
    });

    res.status(200).json({
      status: 'success',
      data: {
        patient: updatedPatient
      }
    });
  } catch (error) {
    console.error('Error updating patient:', error);
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: error.errors.map(e => e.message) 
      });
    }
    res.status(500).json({ error: 'Error updating patient', details: error.message });
  }
};

// Delete a patient
exports.deletePatient = async (req, res) => {
  try {
    const deleted = await Patient.destroy({
      where: { 
        id: req.params.id,
        userId: req.user.id 
      }
    });

    if (!deleted) {
      return res.status(404).json({ error: 'Patient not found or not authorized' });
    }

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    console.error('Error deleting patient:', error);
    res.status(500).json({ error: 'Error deleting patient', details: error.message });
  }
};
