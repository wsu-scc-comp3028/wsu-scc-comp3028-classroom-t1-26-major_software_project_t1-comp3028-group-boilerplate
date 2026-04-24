import multer from "multer";
import path from "path";
import { v4 as uuidv4 } from 'uuid';

//Set the storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    }, 

    //Generate a unique file name
    filename: (req, file, cb) => {
        const uniqueName = uuidv4() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

//Set the allowed file types 
const fileFilter = (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
        cb (null, true);
    } else {
        cb (new Error('Only JPG and PNG files are allowed'), false);
    }
};

export const uploadPhoto = multer ({
    storage, 
    fileFilter, 
    limits: { fileSize: 10 * 1024 * 1024 }
}).single('profilePhoto');