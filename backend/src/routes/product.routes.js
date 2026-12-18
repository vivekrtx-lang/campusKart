import express from "express";
import { getAllProducts,addProduct,deleteProduct } from "../controllers/product.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";

const router =express.Router();
router.get("/", getAllProducts);

// Protected route: pehle verifyJWT chalega -> phir Multer ek photo ("image" field se) pakdega -> phir addProduct chalega
router.post("/add", verifyJWT, upload.single("image"), addProduct);

// Protected route: :id ek dynamic URL parameter hai jo req.params.id mein milta hai
router.delete("/:id", verifyJWT, deleteProduct);

export default router;