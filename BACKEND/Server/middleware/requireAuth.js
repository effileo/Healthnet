// this function does the following

// # Extracts Bearer token → verifies → attaches req.user (id, role, email)

import jwt from "jsonwebtoken";

import dotenv from "dotenv";

dotenv.config();

const secret = process.env.access_secret

export function requireAuth(req, res, next) {
   console.log("🔒 Auth Check:");
   let access_token = req.cookies.healthnet_token;

   // Also check Authorization header
   if (!access_token && req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      access_token = req.headers.authorization.split(" ")[1];
   }

   console.log("   Token found:", access_token ? "YES (Length: " + access_token.length + ")" : "NO");

   if (!access_token) {
      console.log("   ❌ No token provided");
      return res.status(401).json({ message: "not authorized" })
   }

   try {
      const decoded = jwt.verify(access_token, secret)
      console.log("   ✅ Token verified for user:", decoded.userName || decoded.id);
      req.user = decoded;
      next()

   } catch (err) {
      console.log("   ❌ Token verification failed:", err.message);
      return res.status(401).json({ message: " not authorized " })
   }

}