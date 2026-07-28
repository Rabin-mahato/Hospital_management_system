require("dotenv").config();
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

async function init() {
    const { DB_HOST, DB_USER, DB_PASSWORD, DB_NAME } = process.env;

    if (!DB_HOST || !DB_USER || !DB_NAME) {
        console.error("Missing database configuration in .env file.");
        process.exit(1);
    }

    try {
        const connection = await mysql.createConnection({
            host: DB_HOST,
            user: DB_USER,
            password: DB_PASSWORD,
            multipleStatements: true,
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
        await connection.query(`USE \`${DB_NAME}\`;`);

        await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL,
        email VARCHAR(150) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('patient', 'admin', 'doctor') NOT NULL DEFAULT 'patient',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

        const [roleColumn] = await connection.query("SHOW COLUMNS FROM users LIKE 'role';");
        if (roleColumn.length > 0) {
            await connection.query(
                "UPDATE users SET role = 'patient' WHERE role NOT IN ('patient', 'admin', 'doctor') OR role IS NULL;"
            );
            await connection.query(
                "ALTER TABLE users MODIFY COLUMN role ENUM('patient', 'admin', 'doctor') NOT NULL DEFAULT 'patient';"
            );
        }

        await connection.query(`
      CREATE TABLE IF NOT EXISTS doctors (
        doctor_id INT AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(100) NOT NULL,
        last_name VARCHAR(100) NOT NULL,
        specialization VARCHAR(150) NOT NULL,
        phone VARCHAR(50),
        department VARCHAR(150),
        doctor_user_id INT UNIQUE DEFAULT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB;
    `);

        const [doctorUserColumn] = await connection.query("SHOW COLUMNS FROM doctors LIKE 'doctor_user_id';");
        if (doctorUserColumn.length === 0) {
            await connection.query("ALTER TABLE doctors ADD COLUMN doctor_user_id INT UNIQUE DEFAULT NULL;");
        }

        const [departmentColumn] = await connection.query("SHOW COLUMNS FROM doctors LIKE 'department';");
        if (departmentColumn.length === 0) {
            await connection.query("ALTER TABLE doctors ADD COLUMN department VARCHAR(150);");
        }

        const [departmentIdColumn] = await connection.query("SHOW COLUMNS FROM doctors LIKE 'department_id';");
        if (departmentIdColumn.length > 0) {
            await connection.query("ALTER TABLE doctors MODIFY COLUMN department_id INT NULL DEFAULT NULL;");
        }

        await connection.query(`
      CREATE TABLE IF NOT EXISTS appointments (
        appointment_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        doctor_id INT NOT NULL,
        appointment_date DATETIME NOT NULL,
        status ENUM('pending', 'confirmed', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
        notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
        FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id) ON DELETE CASCADE
      ) ENGINE=InnoDB;
    `);

        const [admins] = await connection.query("SELECT user_id FROM users WHERE role = 'admin' LIMIT 1;");

        if (admins.length === 0) {
            const defaultPassword = await bcrypt.hash("admin123", 10);
            await connection.query(
                "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'admin')",
                ["Administrator", "admin@hospital.com", defaultPassword]
            );
            console.log("✅ Default admin user created: admin@hospital.com / admin123");
        }

        const [doctorsUsers] = await connection.query("SELECT user_id FROM users WHERE role = 'doctor' LIMIT 1;");

        if (doctorsUsers.length === 0) {
            const doctorPassword = await bcrypt.hash("doctor123", 10);
            const [doctorUserResult] = await connection.query(
                "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'doctor')",
                ["Dr. Anita Patel", "doctor@hospital.com", doctorPassword]
            );
            await connection.query(
                "INSERT INTO doctors (first_name, last_name, specialization, phone, department, doctor_user_id) VALUES (?, ?, ?, ?, ?, ?)",
                ["Anita", "Patel", "General Physician", "9000000000", "General Medicine", doctorUserResult.insertId]
            );
            console.log("✅ Default doctor user created: doctor@hospital.com / doctor123");
        }

        const [doctorRows] = await connection.query("SELECT doctor_id FROM doctors LIMIT 1;");

        if (doctorRows.length === 0) {
            await connection.query(`INSERT INTO doctors (first_name, last_name, specialization, phone, department) VALUES
        ('Asha', 'Sharma', 'General Physician', '9898989898', 'General Medicine'),
        ('Rohan', 'Verma', 'Pediatrician', '9876543210', 'Pediatrics'),
        ('Meera', 'Singh', 'Cardiologist', '9123456780', 'Cardiology');
      `);
            console.log("✅ Added sample doctors");
        }

        await connection.end();
        console.log("✅ Database initialization complete");
    } catch (error) {
        console.error("Database initialization failed:", error.message);
        process.exit(1);
    }
}

init();
