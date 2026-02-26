import { Request, Response } from "express";
import * as service from "./edge-device.service";

export const create = async (req: Request, res: Response) => {
  try {
    const device = await service.createEdgeDevice(req.body);
    res.status(201).json({
      message: "Edge device created successfully",
      data: device,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (_: Request, res: Response) => {
  const devices = await service.getEdgeDevices();
  res.json({
    message: "Edge devices fetched successfully",
    data: devices,
  });
};

export const getById = async (req: Request, res: Response) => {
  const device = await service.getEdgeDeviceById(Number(req.params.id));
  if (!device) {
    return res.status(404).json({ message: "Edge device not found" });
  }

  res.json({
    message: "Edge device fetched successfully",
    data: device,
  });
};

export const update = async (req: Request, res: Response) => {
  const device = await service.updateEdgeDevice(
    Number(req.params.id),
    req.body
  );

  res.json({
    message: "Edge device updated successfully",
    data: device,
  });
};

export const remove = async (req: Request, res: Response) => {
  await service.deleteEdgeDevice(Number(req.params.id));
  res.json({ message: "Edge device deleted successfully" });
};
