import { Request, Response } from "express";
import * as service from "./ai-config.service";

export const createConfigVersion = async (req: Request, res: Response) => {
  try {
    const version = await service.createConfigVersion(req.body);
    res.status(201).json({
      message: "Config version created successfully",
      data: version,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getConfigVersions = async (_: Request, res: Response) => {
  const versions = await service.getConfigVersions();
  res.json({
    message: "Config versions fetched successfully",
    data: versions,
  });
};

export const getConfigVersionById = async (req: Request, res: Response) => {
  const version = await service.getConfigVersionById(Number(req.params.id));
  if (!version) {
    return res.status(404).json({ message: "Config version not found" });
  }
  res.json({
    message: "Config version fetched successfully",
    data: version,
  });
};

export const updateConfigVersion = async (req: Request, res: Response) => {
  const version = await service.updateConfigVersion(
    Number(req.params.id),
    req.body
  );
  res.json({
    message: "Config version updated successfully",
    data: version,
  });
};

export const deleteConfigVersion = async (req: Request, res: Response) => {
  await service.deleteConfigVersion(Number(req.params.id));
  res.json({ message: "Config version deleted successfully" });
};

export const createCountLine = async (req: Request, res: Response) => {
  try {
    const line = await service.createCountLine(req.body);
    res.status(201).json({
      message: "Count line created successfully",
      data: line,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getCountLines = async (_: Request, res: Response) => {
  const lines = await service.getCountLines();
  res.json({
    message: "Count lines fetched successfully",
    data: lines,
  });
};

export const getCountLineById = async (req: Request, res: Response) => {
  const line = await service.getCountLineById(Number(req.params.id));
  if (!line) {
    return res.status(404).json({ message: "Count line not found" });
  }
  res.json({
    message: "Count line fetched successfully",
    data: line,
  });
};

export const updateCountLine = async (req: Request, res: Response) => {
  const line = await service.updateCountLine(Number(req.params.id), req.body);
  res.json({
    message: "Count line updated successfully",
    data: line,
  });
};

export const deleteCountLine = async (req: Request, res: Response) => {
  await service.deleteCountLine(Number(req.params.id));
  res.json({ message: "Count line deleted successfully" });
};

export const createZone = async (req: Request, res: Response) => {
  try {
    const zone = await service.createZone(req.body);
    res.status(201).json({
      message: "Zone created successfully",
      data: zone,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getZones = async (_: Request, res: Response) => {
  const zones = await service.getZones();
  res.json({
    message: "Zones fetched successfully",
    data: zones,
  });
};

export const getZoneById = async (req: Request, res: Response) => {
  const zone = await service.getZoneById(Number(req.params.id));
  if (!zone) {
    return res.status(404).json({ message: "Zone not found" });
  }
  res.json({
    message: "Zone fetched successfully",
    data: zone,
  });
};

export const updateZone = async (req: Request, res: Response) => {
  const zone = await service.updateZone(Number(req.params.id), req.body);
  res.json({
    message: "Zone updated successfully",
    data: zone,
  });
};

export const deleteZone = async (req: Request, res: Response) => {
  await service.deleteZone(Number(req.params.id));
  res.json({ message: "Zone deleted successfully" });
};

export const createAiSettings = async (req: Request, res: Response) => {
  try {
    const settings = await service.createAiSettings(req.body);
    res.status(201).json({
      message: "AI settings created successfully",
      data: settings,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAiSettings = async (_: Request, res: Response) => {
  const settings = await service.getAiSettings();
  res.json({
    message: "AI settings fetched successfully",
    data: settings,
  });
};

export const getAiSettingsById = async (req: Request, res: Response) => {
  const settings = await service.getAiSettingsById(Number(req.params.id));
  if (!settings) {
    return res.status(404).json({ message: "AI settings not found" });
  }
  res.json({
    message: "AI settings fetched successfully",
    data: settings,
  });
};

export const updateAiSettings = async (req: Request, res: Response) => {
  const settings = await service.updateAiSettings(
    Number(req.params.id),
    req.body
  );
  res.json({
    message: "AI settings updated successfully",
    data: settings,
  });
};

export const deleteAiSettings = async (req: Request, res: Response) => {
  await service.deleteAiSettings(Number(req.params.id));
  res.json({ message: "AI settings deleted successfully" });
};

export const getLatestConfigForCamera = async (req: Request, res: Response) => {
  const cameraId = Number(req.params.cameraId);
  if (Number.isNaN(cameraId)) {
    return res.status(400).json({ message: "Invalid cameraId" });
  }

  const result = await service.getLatestConfigForCamera(cameraId);

  if (!result) {
    return res.status(404).json({ message: "No config found" });
  }

  res.json({
    message: "Latest config fetched successfully",
    data: result,
  });
};
