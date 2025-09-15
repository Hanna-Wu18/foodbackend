// src/utils/prisma.ts
// import { PrismaClient } from "@prisma/client";

// const prisma = new PrismaClient();

// export default prisma;

import { PrismaClient } from '../generated/prisma';
const prisma = new PrismaClient();
export default prisma;