export const APP_NAME = "ERCC Pastor's College, Obi";
export const API_VERSION = "v1";

export const USER_ROLES = [
  "SUPER_ADMIN",
  "ADMIN",
  "REGISTRAR",
  "ACADEMIC_STAFF",
  "LECTURER",
  "STUDENT",
] as const;

export type UserRole = (typeof USER_ROLES)[number];