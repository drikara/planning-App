import {PrismaClient} from "@prisma/client";
import { log } from "console";

const prisma  = new PrismaClient();
async  function testNeonDB(){
    try{
        log("Testing connection to NeonDB...");
        // créer un pole
        const pole = await prisma.pole.create({
            data:{
                nom : "Pole Test",
                type : "GALERIE",
                description  : "description test",
            }
        })
        console.log("pole crée :", pole);
        // lis tous les poles

        const poles = await prisma.pole.findMany();
        console.log("poles dans la BDD", poles);
        
    }catch (error){
        console.error("Erreur lors du test de la connexion à NeonDB :", error);
    }finally {
        await prisma.$disconnect();
    }
}
testNeonDB();