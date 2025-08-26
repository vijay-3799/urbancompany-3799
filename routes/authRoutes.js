import express from 'express';
import passport from 'passport';
import { Register, Login } from '../controllers/authController.js';
import jwt from "jsonwebtoken";

const router = express.Router();

router.post('/Register', Register);
router.post('/Login', Login);

router.get('/oauth/google', 
  passport.authenticate('google', {scope:['profile', 'email'],prompt:'select_account'})
);

router.get('/oauth/google/callback',
  passport.authenticate('google', {failureRedirect:'/Login', session: false}),
  (req,res)=>{
    const token = jwt.sign({id:req.user._id},process.env.JWT_SECRET,{expiresIn:'7d'});
    res.redirect(`${process.env.FRONTEND_URL}/oauth-success?token=${token}`);
  }
)


export default router;
