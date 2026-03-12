import express, { Request, Response, NextFunction } from "express";

async function main() {

    const app = express();
    app.use(express.json());

    app.listen(3000, () => {
        console.log("server is running");
    });
}

main();