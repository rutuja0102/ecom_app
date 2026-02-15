const { createNewUserController, loginController } = require("../controllers/authController");
const { requireSignIn, isAdmin } = require("../middleware/authMiddleware");

const express = require('express');
const router = express.Router();

router.post("/register", createNewUserController);
router.post("/login", loginController);

router.get("/userauth", requireSignIn, (req, res) => {
    res.status(200).send({ ok: true });
});

router.get("/adminauth", requireSignIn, isAdmin, (req, res) => {
    res.status(200).send({ ok: true });
});

module.exports = router;