const { Doctor, Patient, PatientDoctor } = require('../models');

// Get all doctors
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll({
      attributes: { exclude: ['userId'] },
      include: [
        {
          model: Patient,
          as: 'Patients',
          through: { attributes: [] } // Exclude join table attributes
        }
      ],
      order: [['name', 'ASC']]
    });

    res.status(200).json({
      status: 'success',
      results: doctors.length,
      data: {
        doctors
      }
    });
  } catch (error) {
    console.error('Error fetching doctors:', error);
    res.status(500).json({ error: 'Error fetching doctors', details: error.message });
  }
};

// Get a single doctor by ID
exports.getDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByPk(req.params.id, {
      include: [
        {
          model: Patient,
          as: 'Patients',
          through: { attributes: [] },
          attributes: { exclude: ['userId'] }
        }
      ],
      attributes: { exclude: ['userId'] }
    });

    if (!doctor) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    res.status(200).json({
      status: 'success',
      data: {
        doctor
      }
    });
  } catch (error) {
    console.error('Error fetching doctor:', error);
    res.status(500).json({ error: 'Error fetching doctor', details: error.message });
  }
};

// Create a new doctor
exports.createDoctor = async (req, res) => {
  try {
    const doctorData = {
      ...req.body,
      userId: req.user.id
    };

    const doctor = await Doctor.create(doctorData);

    // Remove userId from response
    const doctorResponse = doctor.toJSON();
    delete doctorResponse.userId;

    res.status(201).json({
      status: 'success',
      data: {
        doctor: doctorResponse
      }
    });
  } catch (error) {
    console.error('Error creating doctor:', error);
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: error.errors.map(e => e.message) 
      });
    }
    res.status(500).json({ error: 'Error creating doctor', details: error.message });
  }
};

// Update a doctor
exports.updateDoctor = async (req, res) => {
  try {
    // Only allow admins or the doctor who owns the profile to update
    const whereClause = { id: req.params.id };
    if (req.user.role !== 'admin') {
      whereClause.userId = req.user.id;
    }

    const [updated] = await Doctor.update(req.body, {
      where: whereClause,
      returning: true,
      individualHooks: true
    });

    if (!updated) {
      return res.status(404).json({ error: 'Doctor not found or not authorized' });
    }

    const updatedDoctor = await Doctor.findByPk(req.params.id, {
      attributes: { exclude: ['userId'] }
    });

    res.status(200).json({
      status: 'success',
      data: {
        doctor: updatedDoctor
      }
    });
  } catch (error) {
    console.error('Error updating doctor:', error);
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ 
        error: 'Validation error', 
        details: error.errors.map(e => e.message) 
      });
    }
    res.status(500).json({ error: 'Error updating doctor', details: error.message });
  }
};

// Delete a doctor
exports.deleteDoctor = async (req, res) => {
  try {
    // Only allow admins or the doctor who owns the profile to delete
    const whereClause = { id: req.params.id };
    if (req.user.role !== 'admin') {
      whereClause.userId = req.user.id;
    }

    const deleted = await Doctor.destroy({
      where: whereClause
    });

    if (!deleted) {
      return res.status(404).json({ error: 'Doctor not found or not authorized' });
    }

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    console.error('Error deleting doctor:', error);
    res.status(500).json({ error: 'Error deleting doctor', details: error.message });
  }
};
