import { Router } from "express";
import { body } from "express-validator";
import { login, logout, signUp } from "../controllers/authController.js";
const router = Router();
router.post('/signup', [
    body("username").isLength({ min: 3 }).withMessage("username must beatleast 3 characters"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("password must be atleast 6 characters")
], signUp);
router.post('/login', [
    body("username").notEmpty(), body("password").notEmpty()
], login);
router.post("/logout", logout);
export default router;
//# sourceMappingURL=auth.js.map