const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/*
=========================================
REGISTER PATIENT
=========================================
*/
router.post("/register", async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      first_name,
      last_name,
      gender,
      date_of_birth,
      phone,
      address,
      blood_group,
    } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "Username, Email and Password are required.",
      });
    }

    db.query(
      "SELECT * FROM users WHERE email = ?",
      [email],
      async (err, users) => {
        if (err) {
          return res.status(500).json({ message: err.message });
        }

        if (users.length > 0) {
          return res.status(409).json({
            message: "Email already exists.",
          });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (username,email,password,role) VALUES (?,?,?,'patient')",
          [username, email, hashedPassword],
          (err, result) => {
            if (err) {
              return res.status(500).json({
                message: err.message,
              });
            }

            const userId = result.insertId;
            const patientFirstName = username.trim();
            const patientLastName = "User";
            const patientGender = null;


            db.query(
              `INSERT INTO patients
  (user_id,first_name,last_name,gender,date_of_birth,phone,address,blood_group)
  VALUES (?,?,?,?,?,?,?,?)`,
              [
                userId,
                patientFirstName,
                patientLastName || "User",
                patientGender,
                date_of_birth || null,
                phone || null,
                address || null,
                blood_group || null,
              ],
              (err) => {
                if (err) {
                  return res.status(500).json({
                    message: err.message,
                  });
                }

                res.status(201).json({
                  message: "Registration successful",
                });
              }
            );
          }
        );
      }
    );
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

/*
=========================================
LOGIN
=========================================
*/

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: err.message,
        });
      }

      if (result.length === 0) {
        return res.status(404).json({
          message: "User not found",
        });
      }

      const user = result[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match) {
        return res.status(401).json({
          message: "Invalid password",
        });
      }

      const token = jwt.sign(
        {
          user_id: user.user_id,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      res.json({
        token,
        role: user.role,
        username: user.username,
        user_id: user.user_id,
      });
    }
  );
});

/*
=========================================
PROFILE
=========================================
*/

router.get("/profile", auth, (req, res) => {
  const sql = `
  SELECT
      u.user_id,
      u.username,
      u.email,
      u.role,
      p.first_name,
      p.last_name,
      p.gender,
      p.date_of_birth,
      p.phone,
      p.address,
      p.blood_group
  FROM users u
  LEFT JOIN patients p
  ON u.user_id=p.user_id
  WHERE u.user_id=?
  `;

  db.query(sql, [req.user.user_id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: err.message,
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(result[0]);
  });
});

/*
=========================================
VERIFY TOKEN
=========================================
*/

router.get("/verify", auth, (req, res) => {
  res.json({
    valid: true,
    user: req.user,
  });
});

module.exports = router;