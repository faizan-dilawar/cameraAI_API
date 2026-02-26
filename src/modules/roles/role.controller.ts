import { Request, Response } from "express";
import * as service from "./role.service";

export const create = async (req: Request, res: Response) => {
  try {
    const role = await service.createRole(req.body);
    res.status(201).json({
      message: "Role created successfully",
      data: role,
    });
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const getAll = async (_: Request, res: Response) => {
  const roles = await service.getRoles();
  res.json({
    message: "Roles fetched successfully",
    data: roles,
  });
};

export const getById = async (req: Request, res: Response) => {
  const role = await service.getRoleById(Number(req.params.id));
  if (!role) {
    return res.status(404).json({ message: "Role not found" });
  }
  res.json({
    message: "Role fetched successfully",
    data: role,
  });
};

export const update = async (req: Request, res: Response) => {
  const role = await service.updateRole(Number(req.params.id), req.body);
  res.json({
    message: "Role updated successfully",
    data: role,
  });
};

export const remove = async (req: Request, res: Response) => {
  await service.deleteRole(Number(req.params.id));
  res.json({ message: "Role deleted successfully" });
};
