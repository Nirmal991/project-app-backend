import bcrypt from "bcryptjs";
import jwt, {} from "jsonwebtoken";
import { validationResult } from "express-validator";
import User from "../models/User.js";
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
}
export const createToken = (user) => {
    const payload = { id: user._id, username: user.username };
    const expiresIn = process.env.JWT_EXPIRES_IN || "1d";
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn,
    });
};
export const signUp = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });
    const { username, email, password } = req.body;
    try {
        const existingUser = await User.findOne({ $or: [{ username }, { email }] });
        if (existingUser)
            return res.status(400).json({ message: "Username or email already in use" });
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);
        const user = new User({ username, email, password: hashed });
        await user.save();
        const token = createToken(user);
        if (process.env.USE_COOKIE === 'true') {
            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 24 * 60 * 60 * 1000, // 1 day
                sameSite: "lax",
            });
            return res.redirect(process.env.CLIENT_URL + "/home");
        }
        else {
            return res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email } });
        }
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};
export const login = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ errors: errors.array() });
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user)
            return res.status(400).json({ message: "Invalid credentials" });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch)
            return res.status(400).json({ message: "Invalid credentials" });
        const token = createToken(user);
        if (process.env.USE_COOKIE === "true") {
            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 24 * 60 * 60 * 1000,
                sameSite: "lax",
            });
            return res.redirect(process.env.CLIENT_URL + "/home");
        }
        else {
            return res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
        }
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
};
export const logout = async (req, res) => {
    res.clearCookie("token", { httpOnly: true, sameSite: "lax" });
    return res.json({ message: "Logged out" });
};
//# sourceMappingURL=authController.js.map