const express = require("express");
const db = require("../config/db");

const router = express.Router();

/*
=========================================
GET ALL DEPARTMENTS
=========================================
*/
router.get("/", (req, res) => {

    const sql = `
        SELECT
            department_id,
            department_name
        FROM departments
        ORDER BY department_name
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

module.exports = router;