import express from "express";
import ViteExpress from "vite-express";

const app = express();


app.get("/data", (_, res) => res.send({ hello: "Hello from express typèscript!" }));

ViteExpress.listen(app, 8080, () => console.log("Server is listening...")); 