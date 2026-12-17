import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

// Middleware ke paas 3 cheezein hoti hain: req, res, aur next
export const verifyJWT = async (req, res, next) => {
  try {
    // Step 1: Browser ne jo cookies bheji hain, unme se "token" nikalo
    // Optional chaining (?.) isliye taaki agar req.cookies undefined ho to server crash na kare
    const token = req.cookies?.token;

    // Agar token nahi mila matlab user logged in nahi hai -> yahin se rok do
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Kripya pehle login karein.",
      });
    }

    // Step 2: Token ko apni JWT_SECRET key se verify karo
    // Agar token nakli hua ya expire ho gaya, to ye line error throw karke seedha catch block mein chali jayegi
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Step 3: Token ke andar jo userId thi, usse database mein user dhoondho
    // .select("-password") ka matlab hai password ko chhod kar baaki saara data laao
    const user = await User.findById(decoded.userId).select("-password");

    // Agar user database se delete ho chuka ho
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid token. User exist nahi karta.",
      });
    }

    // Step 4: Found user ko req object mein attach kar do
    // Taaki aage wale controller (jaise addProduct) ko pata rahe ki kaun request bhej raha hai
    req.user = user;

    // Step 5: Sab kuch valid hai -> Gate khol do aur agle function par bhej do
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Token expire ya invalid ho gaya hai. Dobara login karein.",
    });
  }
};