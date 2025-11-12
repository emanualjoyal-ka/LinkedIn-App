import multer from "multer";

const storage=multer.memoryStorage();
const upload=multer({storage:storage,limits:{
     fileSize:25*1024*1024 //25MB
},

    fileFilter:(req,file,cb)=>{
        const allowedType=/jpg|jpeg|png/;
        const mime=allowedType.test(file.mimetype);

        if(mime){
            cb(null,true)
        }else{
            cb(new Error("Only jpg, jpeg, png allowed"))
        }
    }



});

export default upload;