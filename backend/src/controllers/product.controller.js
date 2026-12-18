import Product from "../models/product.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.util.js";

// ==========================================
// 1. ADD PRODUCT (Protected - Sirf Logged-in User)
// ==========================================
export const addProduct = async (req, res) => {
  try {
    const { title, description, price, category } = req.body;

    // Step 1: Text fields check karo
    if (!title || !description || !price || !category) {
      return res.status(400).json({
        success: false,
        message: "Saari product details (title, description, price, category) zaroori hain.",
      });
    }

    // Step 2: Multer ne file ka local path req.file mein rakh diya hoga
    const imageLocalPath = req.file?.path;
    if (!imageLocalPath) {
      return res.status(400).json({
        success: false,
        message: "Product ki photo upload karna zaroori hai.",
      });
    }

    // Step 3: Photo ko Cloudinary par upload karke URL lo
    const imageUrl = await uploadOnCloudinary(imageLocalPath);
    if (!imageUrl) {
      return res.status(500).json({
        success: false,
        message: "Photo upload fail ho gaya. Dobara try karein.",
      });
    }

    // Step 4: Database mein Product save karo
    // req.user._id humein verifyJWT middleware se mila hai!
    const product = await Product.create({
      title,
      description,
      price: Number(price), // Form-data mein sab string aata hai, isliye Number() mein badla
      category,
      image: imageUrl,
      seller: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Product successfully list ho gaya!",
      product,
    });
  } catch (error) {
    console.error("Add Product Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while adding product.",
    });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    // .populate("seller", "name email") -> seller ki ObjectId ki jagah uska naam aur email laa dega!
    // .sort({ createdAt: -1 }) -> sabse naya product sabse upar dikhega
    const products = await Product.find()
      .populate("seller", "name email")  //Produnct ke passto bs seller ki id and hr seller ek user hai ..to seller ki id se populate user me jayega and use id wale user ki name and email le aakr de dega....
      .sort({ createdAt: -1 }); //ascending order  me aayega product like jo recent upload hua hai wo upar aayega..

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("Get Products Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching products.",
    });
  }
};

export const deleteProduct=async (req,res)=>{
    try{

        const {id}=req.params;
        const product =await Product.findById(id);
        if(!product){
            return res.status(501).json({
                success:false,
                message:"product not found!"
            })
        }
        if(req.user._id.toString()!==product.seller.toString()){
            return res.status(403).json({
                success:false,
                message:"you can delete only your files....!!"
            })
        }

        await findByIdAndDelete(id);
        return res.status(200).json({
            success:true,
            message:`product with id:${id} deleted successfully..`
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"upload failed..!!"
        })
    }
}