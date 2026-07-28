const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/*
=========================================
GET ALL DOCTORS
=========================================
*/
router.get("/", (req, res) => {

  const sql = `
        SELECT
            d.doctor_id,
            d.first_name,
            d.last_name,
            d.specialization,
            d.phone,
            d.department_id,
            dep.department_name
        FROM doctors d
        JOIN departments dep
            ON d.department_id = dep.department_id
        ORDER BY d.first_name ASC
    `;

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json({
        message: err.message
      });
    }

    res.json(result);

  });

});

/*
=========================================
GET SINGLE DOCTOR
=========================================
*/
router.get("/:id", (req, res) => {

  const sql = `
        SELECT
            d.doctor_id,
            d.first_name,
            d.last_name,
            d.specialization,
            d.phone,
            d.department_id,
            dep.department_name
        FROM doctors d
        JOIN departments dep
            ON d.department_id = dep.department_id
        WHERE d.doctor_id = ?
    `;

  db.query(sql, [req.params.id], (err, result) => {

    if (err) {
      return res.status(500).json({
        message: err.message
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Doctor not found"
      });
    }

    res.json(result[0]);

  });

});

/*
=========================================
ADD DOCTOR
=========================================
*/
router.post("/", auth, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  const {
    department_id,
    first_name,
    last_name,
    specialization,
    phone
  } = req.body;

  if (
    !department_id ||
    !first_name ||
    !last_name ||
    !specialization
  ) {
    return res.status(400).json({
      message: "All required fields must be filled."
    });
  }

  const sql = `
        INSERT INTO doctors
        (
            department_id,
            first_name,
            last_name,
            specialization,
            phone
        )
        VALUES (?, ?, ?, ?, ?)
    `;

  db.query(
    sql,
    [
      department_id,
      first_name,
      last_name,
      specialization,
      phone
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      res.status(201).json({
        message: "Doctor added successfully.",
        doctor_id: result.insertId
      });

    }
  );

});

/*
=========================================
UPDATE DOCTOR
=========================================
*/
router.put("/:id", auth, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  const {
    department_id,
    first_name,
    last_name,
    specialization,
    phone
  } = req.body;

  const sql = `
        UPDATE doctors
        SET
            department_id=?,
            first_name=?,
            last_name=?,
            specialization=?,
            phone=?
        WHERE doctor_id=?
    `;

  db.query(
    sql,
    [
      department_id,
      first_name,
      last_name,
      specialization,
      phone,
      req.params.id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Doctor not found"
        });
      }

      res.json({
        message: "Doctor updated successfully."
      });

    }
  );

});

/*
=========================================
DELETE DOCTOR
=========================================
*/
router.delete("/:id", auth, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied"
    });
  }

  db.query(
    "DELETE FROM doctors WHERE doctor_id=?",
    [req.params.id],
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Doctor not found"
        });
      }

      res.json({
        message: "Doctor deleted successfully."
      });

    }
  );

});

module.exports = router;