import { v4 as uuid } from "uuid";
import { imagekit } from "@/lib/imagekit";

export const uploadImage = async (base64: string, folder = "projects") => {
  const upload = await imagekit.upload({
    file: base64,
    fileName: `project-${uuid()}.png`,
    folder: folder,
  });

  return {
    success: true,
    message: "Image uploaded successfully",
    data: {
      url: upload.url,
      fileId: upload.fileId,
    },
  };
};

export const deleteImage = async (fileId: string) => {
  try {
    await imagekit.deleteFile(fileId);
    console.log("Image deleted successfully");
  } catch (error) {
    console.error("Error deleting image:", error);
  }
};
