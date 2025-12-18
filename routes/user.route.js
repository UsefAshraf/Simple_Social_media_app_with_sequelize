const userController = require("../Controllers/user.controller");
const express = require("express");
const router = express.Router();

router.post("/", userController.createuser);
router.get("/", userController.findall);
router.get("/:id", userController.findbyid);
router.put("/:id", userController.update);
router.delete("/:id", userController.delete);

module.exports = router;
