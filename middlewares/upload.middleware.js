import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

//supported image format
const allowedMimeTypes = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/jpg"
]);

// Reusable file validation
const imageFileFilter = (req, file, callback) => {
  if (allowedMimeTypes.has(file.mimetype)) {
    return callback(null, true);
  }

  return callback(new Error("Only JPEG, PNG, webp and JPG are allowed."));
};


//Create a separate cloudinary storage instance 
const createImageStorage = (folder, transforation)=> {
  return new CloudinaryStorage({
    cloudinary, 
    params: {
      folder, 
      allowed_formats: ["jpg", "jpeg", "png", "webp"],
      transformation: transforation,
    },
  });
}

// Profile picture upload
const profileStorage = createImageStorage("blog/profiles", [
  { width: 600, height: 600, crop: "limit" }
]);

export const uploadProfilePicture = multer({
  storage: profileStorage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
  },
});



// Banner picture upload
const bannerStorage = createImageStorage("blog/banners", [
  { width: 1600, height: 600, crop: "limit" }
]);

export const uploadBannerPicture = multer({
  storage: bannerStorage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: 8 * 1024 * 1024, // 8MB
    files: 1,
  },
});


// Post image upload
const postStorage = createImageStorage("blog/posts", [
  { width: 1600, height: 600, crop: "limit" }
]);

export const uploadPostPicture = multer({
  storage: postStorage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, 
    files: 2,
  },
});
