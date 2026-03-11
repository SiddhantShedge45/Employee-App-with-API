
const pool = require("../config/db");

class Employee {

  static async getAll() {
    const [rows] = await pool.query("SELECT * FROM Employees");
    return rows;
  }

  static async add(data) {
    const sql = `
      INSERT INTO Employees 
      (FirstName, LastName, DOB, Country, State, City, Qualification, Email, Phone)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
      data.FirstName,
      data.LastName,
      data.DOB,
      data.Country,
      data.State,
      data.City,
      data.Qualification,
      data.Email,
      data.Phone
    ];
    return pool.query(sql, values);
  }

  static async getById(id) {
    const [rows] = await pool.query("SELECT * FROM Employees WHERE Id = ?", [id]);
    return rows[0];
  }

  static async update(id, data) {
    const sql = `
      UPDATE Employees SET 
      FirstName=?, LastName=?, DOB=?, Country=?, State=?, City=?, Qualification=?, Email=?, Phone=?
      WHERE Id=?
    `;
    const values = [
      data.FirstName,
      data.LastName,
      data.DOB,
      data.Country,
      data.State,
      data.City,
      data.Qualification,
      data.Email,
      data.Phone,
      id
    ];
    return pool.query(sql, values);
  }

  static async delete(id) {
    return pool.query("DELETE FROM Employees WHERE Id = ?", [id]);
  }
}

module.exports = Employee;
