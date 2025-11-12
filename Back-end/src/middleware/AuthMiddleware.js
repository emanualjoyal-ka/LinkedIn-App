import jwt from "jsonwebtoken";
import Session from "../Schema/SessionSchema.js";

export const AuthMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.accessToken;
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }
    jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
      if (err || !decoded) {
        return res.status(403).json({ message: "Invalidor expired token" });
      }
      const session = await Session.findOne({
        tokenId: decoded.jti,
        valid: true,
      });

      if (!session) {
        return res
          .status(403)
          .json({ success: false, message: "Session is no longer valid" });
      }
      req.user = {
        id: decoded.userId,
        email: decoded.email,
        jti: decoded.jti,
        exp: decoded.exp,
        iat: decoded.iat,
      };

      req.session = session;

      next();
    });
  } catch (error) {
    res.status(500).json({ error: "SERVER ERROR" });
  }
};
