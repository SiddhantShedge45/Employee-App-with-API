const express = require("express");
const app = express();
const employeeRoutes = require("./routes/employeeRoutes");
const locationRoutes = require("./routes/locationRoutes"); // ✅ location APIs

// Middleware to parse form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set view engine
app.set("view engine", "ejs");

// Routes
app.use("/", employeeRoutes);        // Employee CRUD
app.use("/api", locationRoutes);     // Country/State/City APIs

// Start server
const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
