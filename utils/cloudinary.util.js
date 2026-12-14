import cloudinary from "../config/cloudinary.js";

//Delete one image from cloudinary
export const deleteCloudinaryImage = async (publicId)=> {
  if(!publicId) return null;
  const result = await cloudinary.uploader.destroy(publicId, {
    invalidate: true,
    resource_type: "image",
  });
  return result;
};

//delete multiple images 
export const deleteMultipleCloudinaryImage = async (publicIds=[])=>{
  const validPublicIds= publicIds.filter(Boolean);
  if(validPublicIds.length === 0){
    return [];
  }
  const results = await Promise.allSettled(
    validPublicIds.map((publicId)=> deleteCloudinaryImage(publicId))
  );
  return results; 
};
