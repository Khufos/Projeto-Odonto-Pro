"use server"
import prisma from "@/lib/prisma";

interface GetUserDataPros{
  userId:string;

}

export default async function getUserdata({ userId}:GetUserDataPros){
  // Se userId VIR VAZIO retorne nullo , eviar gasta banco de dados
    if(!userId){
      return null;
    }

    try{
      const user = prisma.user.findFirst({
        where:{
          id: userId
        },
        include:{
          subscription:true,
        }
      })
      if(!user){
        return null;
      }
      return user;
      
    }catch(err){
      return null;
    }

}
