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

### Backend
- Node.js (v14+)
- Express.js

### Database
- **PostgreSQL** (v10+)
  - Robust, open-source relational database
  - ACID compliant
  - Handles complex queries and relationships efficiently
  - Scalable for growing healthcare data

### ORM
- **Sequelize** (v6+)
  - Promise-based Node.js ORM
  - Supports PostgreSQL, MySQL, SQLite, and more
  - Provides easy database migrations and model associations

### Authentication & Security
- JWT (JSON Web Tokens) for stateless authentication
- Bcrypt for password hashing and verification
- Role-based access control (RBAC)
- Environment variables for sensitive configuration

### Development Tools
- Dotenv for environment management
- Nodemon for development server reloading
- PostgreSQL CLI for database management

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user and get JWT token
- `GET /api/auth/me` - Get current user profile
<img width="1437" height="844" alt="Screenshot 2025-10-14 122958" src="https://github.com/user-attachments/assets/962a381a-7ea7-4c00-add5-31ee591e25da" />

### Patients
- `GET /api/patients` - Get all patients for the authenticated user
- `GET /api/patients/:id` - Get a specific patient
- `POST /api/patients` - Create a new patient
- `PUT /api/patients/:id` - Update a patient
- `DELETE /api/patients/:id` - Delete a patient
  <img width="819" height="846" alt="Screenshot 2025-10-14 230833" src="https://github.com/user-attachments/assets/55dd17cf-6023-4315-9283-3bab6557f7d7" />

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get a specific doctor
- `POST /api/doctors` - Create a new doctor (Admin only)
- `PUT /api/doctors/:id` - Update a doctor
- `DELETE /api/doctors/:id` - Delete a doctor (Admin only)
 <img width="1068" height="788" alt="Screenshot 2025-10-14 230918" src="https://github.com/user-attachments/assets/41846a0f-003f-400b-b987-30a3ff659dcb" />


### Mappings
- `POST /api/mappings` - Assign a doctor to a patient
- `GET /api/mappings` - Get all patient-doctor mappings
- `GET /api/mappings/:patientId` - Get all doctors for a specific patient
- `DELETE /api/mappings/:id` - Remove a doctor from a patient
<img width="933" height="836" alt="image" src="https://github.com/user-attachments/assets/b5020745-838e-49d4-bf26-9a9a7836fd94" />

## Screenshots
##PostgreSQL Outputs:
  ##users:
  
    <img width="953" height="153" alt="Screenshot 2025-10-14 232134" src="https://github.com/user-attachments/assets/84cb7913-e514-4592-a6dd-264c9cd85e74" />
    
 ##Doctor with Patient Mappings: 
 
    <img width="727" height="245" alt="Screenshot 2025-10-14 232156" src="https://github.com/user-attachments/assets/b14d667d-ce5e-45b0-b48b-a92425299ecb" />

 ##Doctors Lists:
  
    <img width="556" height="241" alt="Screenshot 2025-10-14 232214" src="https://github.com/user-attachments/assets/0d195ba9-a054-4c85-825b-ac9a3f3cb4eb" />


## Setup Instructions

1. **Prerequisites**
   - Node.js (v14 or later) - [Download Node.js](https://nodejs.org/)
   - PostgreSQL (v10 or later) - [Download PostgreSQL](https://www.postgresql.org/download/)
   - npm or yarn
   - PostgreSQL client (like pgAdmin, DBeaver, or psql CLI)

2. **PostgreSQL Database Setup**
   - Install PostgreSQL if not already installed
   - Open psql or your preferred PostgreSQL client
   - Create a new database and user:
     ```sql
     -- Connect to PostgreSQL
     psql -U postgres
     
     -- Create database
     CREATE DATABASE healthcare_db;
     
       -- Create user with password (replace 'your_password' with a strong password)
     CREATE USER healthcare_user WITH PASSWORD 'your_secure_password';
     
     -- Grant privileges
     GRANT ALL PRIVILEGES ON DATABASE healthcare_db TO healthcare_user;
     \c healthcare_db
     GRANT ALL ON SCHEMA public TO healthcare_user;
     ```
   - Verify the database is accessible:
     ```bash
     psql -h localhost -U healthcare_user -d healthcare_db
     ```

3. **Install Dependencies**
   ```bash
   npm install
   ```

4. **Environment Variables**
   Create a `.env` file in the root directory with your PostgreSQL credentials:
   ```
   # Database Configuration
   DB_HOST=localhost
   DB_USER=healthcare_user
   DB_PASS=your_secure_password
   DB_NAME=healthcare_db
   
   # JWT Configuration
   JWT_SECRET=your_secure_jwt_secret_key
   JWT_EXPIRES_IN=24h
   
   # Server Configuration
   PORT=3000
   NODE_ENV=development
   ```

5. **Database Migrations**
   The application uses Sequelize's sync feature which will automatically create all tables on startup.
   - Tables will be created with proper relationships
   - Initial data can be seeded if configured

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
