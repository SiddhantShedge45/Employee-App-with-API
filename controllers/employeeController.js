
const Employee = require("../models/employeeModel");

const countries = ["India", "USA", "UK", "Canada", "Australia"];
const states = ["Maharashtra", "Karnataka", "Delhi", "Gujarat", "Tamil Nadu"];

exports.home = async (req, res) => {
  try {
    const employees = await Employee.getAll();
    res.render("index", { employees });
  } catch (err) {
    console.error("DB ERROR:", err);
    res.send("Error fetching employees");
  }
};

exports.addPage = (req, res) => {
  res.render("add", { countries, states });
};

exports.add = async (req, res) => {
  await Employee.add(req.body);
  res.redirect("/");
};

exports.editPage = async (req, res) => {
  const employee = await Employee.getById(req.params.id);
  res.render("edit", { employee, countries, states });
};

exports.update = async (req, res) => {
  await Employee.update(req.params.id, req.body);
  res.redirect("/");
};

exports.delete = async (req, res) => {
  await Employee.delete(req.params.id);
  res.redirect("/");
};
