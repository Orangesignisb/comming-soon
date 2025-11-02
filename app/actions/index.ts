"use server";

import { deleteImage, uploadImage } from "@/lib/helper";
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import { revalidatePath } from "next/cache";

interface ProjectData {
  title: string;
  description: string;
  imageFile: string;
}

export const createProject = async (data: ProjectData) => {
  try {
    await connectDB();

    if (!data.imageFile) {
      return { success: false, message: "Image is required" };
    }

    const { data: imageData } = await uploadImage(data.imageFile, "projects");
    const { url, fileId } = imageData;

    const project = await Project.create({
      title: data.title,
      description: data.description,
      imageUrl: url,
      fileId: fileId,
    });

    revalidatePath("/admin");
    return {
      success: true,
      message: "Project created successfully",
      data: {
        name: project.title,
        description: project.description,
        image: project.imageUrl,
        createdAt: project.createdAt,
      },
    };
  } catch (error) {
    console.error("Error creating project:", error);
    return { success: false, message: "Error creating project" };
  }
};

export const getAllProjects = async (limit?: number) => {
  try {
    await connectDB();

    const query = Project.find({}).sort({ createdAt: -1 });

    if (limit && typeof limit === "number") {
      query.limit(limit);
    }

    const projects = await query.lean();

    const formattedProjects = projects.map((p) => ({
      id: p._id.toString(),
      name: p.title,
      description: p.description,
      image: p.imageUrl,
      createdAt: p.createdAt,
    }));

    return {
      success: true,
      message: "Projects fetched successfully",
      data: formattedProjects,
    };
  } catch (error) {
    console.error("Error fetching projects:", error);
    return { success: false, message: "Error fetching projects" };
  }
};

export const getSingleProject = async (id: string) => {
  try {
    await connectDB();
    const project = await Project.findById(id).lean();

    if (!project) {
      return { success: false, message: "Project not found" };
    }

    return {
      success: true,
      message: "Project fetched successfully",
      data: project,
    };
  } catch (error) {
    console.error("Error creating project:", error);
    return { success: false, message: "Error fetching projects" };
  }
};

export const updateProject = async (id: string, data: ProjectData) => {
  try {
    await connectDB();

    const project = await Project.findById(id);
    if (!project) {
      return { success: false, message: "Project not found" };
    }

    let imageUrl = project.imageUrl;
    let fileId = project.fileId;

    // If new image provided, delete old one & upload new
    if (data.imageFile) {
      if (fileId) await deleteImage(fileId);
      const { data: imageData } = await uploadImage(data.imageFile, "projects");
      imageUrl = imageData.url;
      fileId = imageData.fileId;
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      {
        $set: {
          title: data.title,
          description: data.description,
          imageUrl,
          fileId,
        },
      },
      { new: true } // return updated document
    ).lean();

    if (!updated) {
      return { success: false, message: "Failed to update project" };
    }

    // ✅ Format the response to match frontend expectation
    const formattedProject = {
      id: updated._id.toString(),
      name: updated.title,
      description: updated.description,
      image: updated.imageUrl,
      createdAt: updated.createdAt,
    };

    revalidatePath("/admin");

    return {
      success: true,
      message: "Project updated successfully",
      data: formattedProject,
    };
  } catch (error) {
    console.error("Error updating project:", error);
    return { success: false, message: "Error updating project" };
  }
};

export const deleteProject = async (id: string) => {
  try {
    await connectDB();
    const project = await Project.findById(id);
    if (!project) {
      return { success: false, message: "Project not found" };
    }

    await deleteImage(project.fileId);
    await Project.findByIdAndDelete(id);

    revalidatePath("/admin");
    return {
      success: true,
      message: "Project deleted successfully",
    };
  } catch (error) {
    console.error("Error creating project:", error);
    return { success: false, message: "Error deleting project" };
  }
};
