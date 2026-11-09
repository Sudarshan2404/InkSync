export { db } from "./prisma/db.js";
export type { Contract } from "./prisma/contract.d.ts";

import { db } from "./prisma/db.js";

export const user: typeof db.orm.public.User = db.orm.public.User;
export const room: typeof db.orm.public.Room = db.orm.public.Room;
export const chat: typeof db.orm.public.Chat = db.orm.public.Chat;
