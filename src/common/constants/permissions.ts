export const PERMISSIONS = {
  BRANCH_READ: "branch:read",
  BRANCH_CREATE: "branch:create",
  BRANCH_UPDATE: "branch:update",
  BRANCH_DELETE: "branch:delete",

  CAMERA_READ: "camera:read",
  CAMERA_CREATE: "camera:create",
  CAMERA_UPDATE: "camera:update",
  CAMERA_DELETE: "camera:delete",
  CAMERA_HARD_DELETE: "camera:hard_delete",
  CAMERA_METADATA_READ: "camera:metadata:read",

  EDGE_DEVICE_READ: "edge_device:read",
  EDGE_DEVICE_CREATE: "edge_device:create",
  EDGE_DEVICE_UPDATE: "edge_device:update",
  EDGE_DEVICE_DELETE: "edge_device:delete",

  USER_READ: "user:read",
  USER_CREATE: "user:create",
  USER_UPDATE_ROLES: "user:update_roles",

  ROLE_READ: "role:read",
  ROLE_CREATE: "role:create",
  ROLE_UPDATE: "role:update",
  ROLE_DELETE: "role:delete",

  AI_CONFIG_READ: "ai_config:read",
  AI_CONFIG_WRITE: "ai_config:write",
} as const;

export type PermissionKey =
  (typeof PERMISSIONS)[keyof typeof PERMISSIONS];
