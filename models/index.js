const User = require('./User');
const Patient = require('./Patient');
const Doctor = require('./Doctor');
const PatientDoctor = require('./PatientDoctor');

// User-Patient Relationship (One-to-Many)
User.hasMany(Patient, { foreignKey: 'userId' });
Patient.belongsTo(User, { foreignKey: 'userId' });

// User-Doctor Relationship (One-to-Many)
User.hasMany(Doctor, { foreignKey: 'userId' });
Doctor.belongsTo(User, { foreignKey: 'userId' });

// Patient-Doctor Many-to-Many Relationship through PatientDoctor
Patient.belongsToMany(Doctor, { 
  through: PatientDoctor,
  foreignKey: 'patientId',
  otherKey: 'doctorId'
});

Doctor.belongsToMany(Patient, { 
  through: PatientDoctor,
  foreignKey: 'doctorId',
  otherKey: 'patientId'
});

// Associations for PatientDoctor
PatientDoctor.belongsTo(Patient, { foreignKey: 'patientId' });
PatientDoctor.belongsTo(Doctor, { foreignKey: 'doctorId' });
Patient.hasMany(PatientDoctor, { foreignKey: 'patientId' });
Doctor.hasMany(PatientDoctor, { foreignKey: 'doctorId' });

module.exports = {
  User,
  Patient,
  Doctor,
  PatientDoctor
};
