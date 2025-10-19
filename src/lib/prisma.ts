// import {  PrismaClient } from '@prisma/client'; // foi usado esse import antes do migrate

import {  PrismaClient } from '../generated/prisma/client';
let prisma: PrismaClient

if(process.env.NODE_ENV === 'production'){
    prisma = new PrismaClient();
}else{
    let globalWithPrisma = global as typeof globalThis & { prisma:PrismaClient }


if(!globalWithPrisma.prisma){
    globalWithPrisma.prisma= new PrismaClient();
}
 prisma= globalWithPrisma.prisma;
}

export default prisma;