import jwt from "jsonwebtoken";
export const requireAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        const tokenFromHeader = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;
        const token = tokenFromHeader || (req.cookies && req.cookies.token) || null;
        if (!token) {
            return res.status(401).json({ message: "No token provided, authorization denied" });
        }
        const secret = process.env.JWT_SECRET;
        const decoded = jwt.verify(token, secret);
        req.user = { id: decoded.id, username: decoded.username };
        next();
    }
    catch (err) {
        console.log(err);
        return res.status(401).json({ message: "Token is not valid" });
    }
};
//# sourceMappingURL=authMiddleware.js.map