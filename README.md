# Healthcare Management System - Backend

A RESTful API for managing patients, doctors, and their relationships in a healthcare system.

## Features

- User authentication with JWT
- Patient management (CRUD operations)
- Doctor management (CRUD operations)
- Patient-Doctor relationship management
- Role-based access control (Admin/User)
- PostgreSQL database integration
- Input validation and error handling

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT for authentication
- Bcrypt for password hashing
- Dotenv for environment variables

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get JWT token
- `GET /api/auth/me` - Get current user profile

### Patients
- `GET /api/patients` - Get all patients for the authenticated user
- `GET /api/patients/:id` - Get a specific patient
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update a patient
- `DELETE /api/patients/:id` - Delete a patient

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get a specific doctor
- `POST /api/doctors` - Create a new doctor (Admin only)
- `PUT /api/doctors/:id` - Update a doctor
- `DELETE /api/doctors/:id` - Delete a doctor (Admin only)

### Mappings
- `POST /api/mappings` - Assign a doctor to a patient
- `GET /api/mappings` - Get all patient-doctor mappings
- `GET /api/mappings/:patientId` - Get all doctors for a specific patient
- `DELETE /api/mappings/:id` - Remove a doctor from a patient

## Setup Instructions

1. **Prerequisites**
   - Node.js (v14 or later)
   - PostgreSQL (v10 or later)
   - npm or yarn

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the root directory with the following variables:
   ```
   DB_HOST=localhost
   DB_USER=your_db_username
   DB_PASS=your_db_password
   DB_NAME=healthcare_db
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRES_IN=24h
   PORT=3000
   ```

4. **Database Setup**
   - Create a new PostgreSQL database named `healthcare_db`
   - Update the database credentials in the `.env` file

5. **Run Migrations**
   The application will automatically create the necessary tables on startup.

6. **Start the Server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

7. **API Documentation**
   The API will be available at `http://localhost:3000`

## Testing

To run tests (if available):
```bash
npm test
```

## License

This project is licensed under the MIT License.
