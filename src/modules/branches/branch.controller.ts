import * as service from "./branch.service";

export const create = async (req: any, res: any) => {
  const branch = await service.createBranch(req.body);
  res.status(201).json({
    message: "Branch created successfully",
    data: branch,
  });
};

export const getAll = async (_: any, res: any) => {
  const branches = await service.getBranches();
  res.json({
    message: "Branches fetched successfully",
    data: branches,
  });
};

export const getById = async (req: any, res: any) => {
  const branch = await service.getBranchById(Number(req.params.id));
  if (!branch) {
    return res.status(404).json({
      message: "Branch not found",
    });
  }

  res.json({
    message: "Branch fetched successfully",
    data: branch,
  });
};

export const update = async (req: any, res: any) => {
  const branch = await service.updateBranch(
    Number(req.params.id),
    req.body
  );

  res.json({
    message: "Branch updated successfully",
    data: branch,
  });
};

export const remove = async (req: any, res: any) => {
  await service.deleteBranch(Number(req.params.id));

  res.json({
    message: "Branch deleted successfully",
  });
};
