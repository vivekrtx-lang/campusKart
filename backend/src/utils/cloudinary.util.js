import {v2 as cloudinary} from "cloudinary";
import fs from "fs";
import dotenv from "dotenv"

dotenv.config();

cloudinary.config({
    cloud_name:process.env.CLOUDINARY_CLOUD_NAME,
    api_key:process.env.CLOUDINARY_API_KEY,
    api_secret:process.env.CLOUDINARY_API_SECRET

})
export  const uploadOnCloudinary= async (localFilePath)=>{
    try{
        if(!localFilePath){
            return null;
        }
        const response= await cloudinary.uploader.upload(localFilePath,{
            resource_type:"auto" // khud detect kr lega ki photo hai ya video ya audio...
        })

        fs.unlinkSync(localFilePath);
        return response.secure_url;
    }
    catch (error) {
        // Agar upload fail ho gaya, tab bhi server par kachra (temp file) mat chhodo—delete kar do
        if (fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
        }
        console.error("Cloudinary Upload Error:", error.message);
        return null;
    }

};

