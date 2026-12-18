import multer from "multer";


//multer.diskstorage files ko ram me store krne ke bajaye disk me store krta hai...
//iske andar ek obje likhte hain jisme do chiz likhte hain destinatoion (kha save krna hai) and file name kis name se save krna hai......
const storage=multer.diskStorage({
    destination:function(req,file,cb){
             cb(null,"./public/temp");       
    },
    filename:function(req,file,cb){
        const fileName=`${Date.now()}-${file.originalname}`
        cb(null,fileName);
    }
})

export const upload=multer({storage});