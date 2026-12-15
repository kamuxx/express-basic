import express, { Router, json, type Request, type Response } from "express";
import cors from "cors";
import dotenv from "dotenv"

const port = Bun.env.APP_PORT || 3000;
const app = express();

const initServer = () => {
  console.log(`App is running over: ${port}!`);
}

app.get("/", (req: Request, res: Response) => {
  console.log(`endpoint ${req.url} was called!`);
  return res.send("Api funciona");
})

app.listen(port,initServer)
