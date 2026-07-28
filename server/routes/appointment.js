const express = require("express");
const db = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

/*
====================================================
GET ALL APPOINTMENTS
Admin -> All appointments
Patient -> Only own appointments
====================================================
*/
router.get("/", auth, (req, res) => {

  let sql = "";
  let values = [];

  if (req.user.role === "admin") {

    sql = `
            SELECT

                a.appointment_id,
                a.appointment_date,
                a.appointment_time,
                a.reason,
                a.status,
                a.requested_at,

                p.patient_id,
                p.first_name AS patient_first_name,
                p.last_name AS patient_last_name,

                d.doctor_id,
                d.first_name AS doctor_first_name,
                d.last_name AS doctor_last_name,
                d.specialization,

                dep.department_name

            FROM appointments a

            JOIN patients p
            ON a.patient_id = p.patient_id

            JOIN doctors d
            ON a.doctor_id = d.doctor_id

            JOIN departments dep
            ON d.department_id = dep.department_id

            ORDER BY
            a.appointment_date DESC,
            a.appointment_time DESC
        `;

  } else {

    sql = `
            SELECT

                a.appointment_id,
                a.appointment_date,
                a.appointment_time,
                a.reason,
                a.status,
                a.requested_at,

                d.doctor_id,
                d.first_name AS doctor_first_name,
                d.last_name AS doctor_last_name,
                d.specialization,

                dep.department_name

            FROM appointments a

            JOIN patients p
            ON a.patient_id = p.patient_id

            JOIN doctors d
            ON a.doctor_id = d.doctor_id

            JOIN departments dep
            ON d.department_id = dep.department_id

            WHERE p.user_id = ?

            ORDER BY
            a.appointment_date DESC,
            a.appointment_time DESC
        `;

    values = [req.user.user_id];
  }

  db.query(sql, values, (err, result) => {

    if (err) {
      return res.status(500).json({
        message: err.message
      });
    }

    res.json(result);

  });

});
/*
====================================================
BOOK APPOINTMENT
====================================================
*/
router.post("/", auth, (req, res) => {

  const {
    doctor_id,
    appointment_date,
    appointment_time,
    reason
  } = req.body;

  // Validate required fields
  if (
    !doctor_id ||
    !appointment_date ||
    !appointment_time ||
    !reason
  ) {
    return res.status(400).json({
      message: "All fields are required."
    });
  }

  // Find patient using logged-in user
  const patientSql = `
        SELECT patient_id
        FROM patients
        WHERE user_id = ?
    `;

  db.query(
    patientSql,
    [req.user.user_id],
    (err, patientResult) => {

      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      if (patientResult.length === 0) {
        return res.status(404).json({
          message: "Patient record not found."
        });
      }

      const patient_id = patientResult[0].patient_id;

      const insertSql = `
                INSERT INTO appointments
                (
                    patient_id,
                    doctor_id,
                    appointment_date,
                    appointment_time,
                    reason
                )
                VALUES (?, ?, ?, ?, ?)
            `;

      db.query(
        insertSql,
        [
          patient_id,
          doctor_id,
          appointment_date,
          appointment_time,
          reason
        ],
        (err, result) => {

          if (err) {
            return res.status(500).json({
              message: err.message
            });
          }

          res.status(201).json({
            message: "Appointment booked successfully.",
            appointment_id: result.insertId
          });

        }
      );

    }
  );

});/*
====================================================
UPDATE APPOINTMENT STATUS (ADMIN ONLY)
====================================================
*/
router.put("/:id/status", auth, (req, res) => {

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied."
    });
  }

  const { status } = req.body;

  const validStatus = [
    "Pending",
    "Approved",
    "Rejected",
    "Completed",
    "Cancelled"
  ];

  if (!validStatus.includes(status)) {
    return res.status(400).json({
      message: "Invalid appointment status."
    });
  }

  const sql = `
        UPDATE appointments
        SET status = ?
        WHERE appointment_id = ?
    `;

  db.query(
    sql,
    [
      status,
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
          message: "Appointment not found."
        });
      }

      res.json({
        message: "Appointment status updated successfully."
      });

    }
  );

});


/*
====================================================
DELETE APPOINTMENT
====================================================
*/
router.delete("/:id", auth, (req, res) => {

  let sql = "";
  let values = [];

  if (req.user.role === "admin") {

    sql = `
            DELETE FROM appointments
            WHERE appointment_id = ?
        `;

    values = [
      req.params.id
    ];

  } else {

    sql = `
            DELETE a

            FROM appointments a

            JOIN patients p
            ON a.patient_id = p.patient_id

            WHERE
            a.appointment_id = ?
            AND
            p.user_id = ?
        `;

    values = [
      req.params.id,
      req.user.user_id
    ];

  }

  db.query(
    sql,
    values,
    (err, result) => {

      if (err) {
        return res.status(500).json({
          message: err.message
        });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Appointment not found."
        });
      }

      res.json({
        message: "Appointment deleted successfully."
      });

    }
  );

});


module.exports = router;