import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${process.env.BACKEND_URL}/api/auth/oauth/google/callback`,
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ email: profile.emails[0].value });

        if (!user) {
          // Create a new user with role 'user' or 'admin' manually
          user = await User.create({
            username: profile.displayName,
            email: profile.emails[0].value,
            password: "oauth_placeholder",
            role: "admin", // Set role here (or based on email, etc.)
          });
        }
        

        // Create JWT token including role
        const token = jwt.sign(
          { id: user._id, role: user.role },
          process.env.JWT_SECRET,
          { expiresIn: "15min" }
        );

        user.token = token; // Optional: attach token to user if needed

        return done(null, user); // Attach user object to req.user
      } catch (err) {
        return done(err, null);
      }
    }
  )
);