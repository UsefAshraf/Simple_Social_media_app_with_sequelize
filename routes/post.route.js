const postController = require("../Controllers/post.controller");
const express = require("express");
const router = express.Router();

router.post("/", postController.createpost);
router.get("/", postController.findall);
router.get("/:id", postController.findbyid);
router.get("/user/:id", postController.findbyuserid);
router.put("/:id", postController.update);
router.delete("/:id", postController.delete);


module.exports = router;



