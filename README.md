# 🏥 Hospital Management System

A full-stack **Hospital Management System** developed as a **DBMS Mini Project**.

This project provides an online platform where patients can register, view doctors, book appointments, and track their appointment status. The administrator can manage doctors and approve or reject appointments.

---

# 📌 Project Overview

The Hospital Management System is designed to manage hospital operations digitally.

The system includes:

- Patient registration and authentication
- Doctor management
- Department management
- Online appointment booking
- Appointment approval/rejection
- Database management using MySQL

---

# 🚀 Features

## 👤 Patient Features

- Register a new account
- Login securely
- View available doctors
- Book appointments
- View booked appointments
- Track appointment status

---

## 👨‍💼 Admin Features

- Admin login
- View registered users
- Manage doctors
- View all appointments
- Approve appointments
- Reject appointments

---

# 🛠️ Technologies Used

## Frontend

- React.js
- Vite
- React Router
- CSS

## Backend

- Node.js
- Express.js
- JWT Authentication
- bcrypt

## Database

- MySQL

---

# 📂 Project Structure

```
Hospital_management_system/

│
├── client/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
│   ├── Admin_dashboard.png
│   ├── appointment_table.png
│   ├── Book_appointment.png
│   ├── doctor.png
│   ├── login.png
│   ├── My_appointments.png
│   ├── patient_table.png
│   ├── Register.png
│   └── User.png
│
├── hospital_db.sql
└── README.md
```

---

# 🗄️ Database Design

The system uses a MySQL relational database.

## Tables

### Users Table

Stores login information.

Attributes:

- user_id (Primary Key)
- username
- email
- password
- role


### Departments Table

Stores hospital departments.

Attributes:

- department_id (Primary Key)
- department_name
- description


### Doctors Table

Stores doctor information.

Attributes:

- doctor_id (Primary Key)
- department_id (Foreign Key)
- first_name
- last_name
- specialization
- phone


### Patients Table

Stores patient information.

Attributes:

- patient_id (Primary Key)
- user_id (Foreign Key)
- first_name
- last_name
- gender
- date_of_birth
- phone
- address
- blood_group


### Appointments Table

Stores appointment details.

Attributes:

- appointment_id (Primary Key)
- patient_id (Foreign Key)
- doctor_id (Foreign Key)
- appointment_date
- appointment_time
- reason
- status

---

# 🔗 Database Relationships

```
Users
  |
  | 1 : 1
  |
Patients


Departments
  |
  | 1 : Many
  |
Doctors


Patients
  |
  | 1 : Many
  |
Appointments


Doctors
  |
  | 1 : Many
  |
Appointments
```

---

# ⚙️ Installation and Setup

## Step 1: Clone Repository

```
git clone https://github.com/Rabin-mahato/Hospital_management_system.git
```

---

# Backend Setup

Go to server folder:

```
cd server
```

Install dependencies:

```
npm install
```

Start backend server:

```
npm start
```

Backend runs on:

```
http://localhost:5000
```

---

# Frontend Setup

Open another terminal.

Go to client folder:

```
cd client
```

Install dependencies:

```
npm install
```

Run frontend:

```
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 🔐 Sample Login Credentials

## Admin Login

```
Username: admin
Password: admin123
```

---

## Patient Login

```
Username: ram
Password: 123456
```

```
Username: sita
Password: 123456
```

```
Username: hari
Password: 123456
```

---

# 📸 Screenshots

## Login Page

![Login Page](screenshots/login.png)


---

## Register Page

![Register Page](screenshots/Register.png)


---

## Doctor List

![Doctor Page](screenshots/doctor.png)


---

## Book Appointment

![Book Appointment](screenshots/Book_appointment.png)


---

## My Appointments

![My Appointments](screenshots/My_appointments.png)


---

## Admin Dashboard

![Admin Dashboard](screenshots/Admin_dashboard.png)


---

# 🗃️ Database Screenshots

## Users Table

![Users Table](screenshots/User.png)


---

## Patients Table

![Patients Table](screenshots/patient_table.png)


---

## Appointment Table

![Appointment Table](screenshots/appointment_table.png)


---

# 🎥 Demo Video

Demo video link:

```
Add YouTube Unlisted Video Link Here
```

Example:

```
https://youtu.be/your-video-link
```

---

# 📚 Learning Outcomes

Through this project, I learned:

- Database schema design
- Primary key and foreign key relationships
- SQL queries
- CRUD operations
- REST API development
- Authentication using JWT
- Frontend and backend integration
- Real-world database management

---

# 👨‍💻 Author

**Rabin Kumar Mahato**

Kathmandu University  
Bachelor of Engineering in Computer Science and Engineering
