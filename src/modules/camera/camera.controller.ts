import { Request, Response } from "express";
import * as service from "./camera.service";

export const create = async (req: Request, res: Response) => {
  try {
    const camera = await service.createCamera(req.body);
    res.status(201).json({
      message: "Camera created successfully",
      data: camera,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (_: Request, res: Response) => {
  const cameras = await service.getCameras();
  res.json({
    message: "Cameras fetched successfully",
    data: cameras,
  });
};

export const getById = async (req: Request, res: Response) => {
  const camera = await service.getCameraById(Number(req.params.id));
  if (!camera) {
    return res.status(404).json({ message: "Camera not found" });
  }

  res.json({
    message: "Camera fetched successfully",
    data: camera,
  });
};

export const update = async (req: Request, res: Response) => {
  const camera = await service.updateCamera(Number(req.params.id), req.body);
  if (!camera) {
    return res.status(404).json({ message: "Camera not found" });
  }

  res.json({
    message: "Camera updated successfully",
    data: camera,
  });
};

export const remove = async (req: Request, res: Response) => {
  const deleted = await service.deleteCamera(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ message: "Camera not found" });
  }
  res.json({ message: "Camera deleted successfully" });
};

export const getMetadataHistory = async (req: Request, res: Response) => {
  const cameraId = Number(req.params.id);
  if (Number.isNaN(cameraId)) {
    return res.status(400).json({ message: "Invalid camera id" });
  }

  const history = await service.getCameraMetadataHistory(cameraId);
  res.json({
    message: "Camera metadata history fetched successfully",
    data: history,
  });
};

export const hardRemove = async (req: Request, res: Response) => {
  const deleted = await service.hardDeleteCamera(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ message: "Camera not found" });
  }
  res.json({ message: "Camera permanently deleted successfully" });
};
