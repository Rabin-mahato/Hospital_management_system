require("dotenv").config();
const bcrypt = require("bcrypt");
const mysql = require("mysql2/promise");

async function fixAdminPassword() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
        });

        const hashedPassword = await bcrypt.hash("admin123", 10);

        const [result] = await connection.query(
            "UPDATE users SET password = ? WHERE email = ? AND role = 'admin'",
            [hashedPassword, "admin@hospital.com"]
        );

        if (result.affectedRows === 0) {
            // Admin doesn't exist, create it
            await connection.query(
                "INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'admin')",
                ["Administrator", "admin@hospital.com", hashedPassword]
            );
            console.log("✅ Created admin user: admin@hospital.com / admin123");
        } else {
            console.log("✅ Updated admin password: admin@hospital.com / admin123");
        }

        await connection.end();
    } catch (error) {
        console.error("❌ Error:", error.message);
    }
}

fixAdminPassword();
