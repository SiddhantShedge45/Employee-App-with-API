
const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employeeController");

router.get("/", employeeController.home);
router.get("/add", employeeController.addPage);
router.post("/add", employeeController.add);
router.get("/edit/:id", employeeController.editPage);
router.post("/update/:id", employeeController.update);
router.get("/delete/:id", employeeController.delete);

module.exports = router;
