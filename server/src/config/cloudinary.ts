import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import {
  CLOUDINARY_API_KEY,
  CLOUDINARY_CLOUD_NAME,
  CLOUDINARY_SECRET_KEY,
  NODE_ENV,
} from "../constants/env";

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_SECRET_KEY,
  secure: NODE_ENV === "prodiction",
});

export const uploadToCloudinary = (
  buffer: Buffer<ArrayBufferLike>,
  publicId?: string
): Promise<UploadApiResponse | undefined> => {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          resource_type: "image",
          folder: "todolist-api",
          public_id: publicId,
          transformation: { quality: "auto" },
        },
        (error, result) => {
          if (error) {
            console.log("Error uploading to cloudinary: ", error);
            reject(error);
          }

          resolve(result);
        }
      )
      .end(buffer);
  });
};

export default cloudinary;
