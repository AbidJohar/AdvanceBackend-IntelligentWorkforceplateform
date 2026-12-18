import "dotenv/config";

import app from "./app.js";
import { prisma } from "../src/infrastructure/database/prisma.js"


const PORT = Number(process.env.PORT) || 5000;

async function connectDB() {

    try {

        await prisma.$connect();

        console.log("PostgreSQL is connected");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);

        });

        } catch (error) {

             console.error(`PostgreSQL connection Error : ${error}`);

        }

    };

connectDB();


