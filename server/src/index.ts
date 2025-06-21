import express, { Request, Response, NextFunction } from "express";
import path from "path";

const app = express();

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.log(err);
  res.status(400).json({ message: "something went wrong" });
});
app.get("/", (req, res) => {
  res.send("Hello world");
  //throw new Error("Something went wring");
});

app.get("/images", (req, res) => {
  res.sendFile(path.join(__dirname, "../images/image.png"));
});
app.listen(3000, () => console.log("Listening in http://localhost:3000"));
