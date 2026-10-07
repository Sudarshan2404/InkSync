import crypto from "crypto";

export const generateSlug = () => {
  const slug = crypto.randomBytes(6).toString("base64url");
  return slug;
};
