import { Request, Response } from "express";
import { createUserService, getUsers, updateUserRoles } from "./user.service";

export const createUser = async (req: Request, res: Response) => {
  try {
    const user = await createUserService(req.body);
    // console.log("userfromController", user)

    res.status(201).json({
      message: "User created successfully",
      data: user,
    });
  } catch (e: any) {
    res.status(400).json({
      message: e.message || "Failed to create user",
    });
  }
};
export const changeUserRoles = async (req: any, res: Response) => {
  await updateUserRoles(
    req.params.userId,
    req.body.roles,
    req.user.userId
  );

  res.json({ message: "Roles updated" });
};

export const getAll = async (_: any, res: any) => {
  const allUsers = await getUsers()
  res.json({
    message: "Users fetched successfully",
    data: allUsers,
  });
};
