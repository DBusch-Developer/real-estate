import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import tagsRouter from "./tags/index.js";
import listingsRouter from "./listings/index.js";
import questionRouter from "./question/index.js";
import meetingRouter from "./meeting/index.js";
import emailRouter from "./emails/index.js";

const app = express();
app.use(express.json()); // To parse request body
app.use(cors());
const port = 8006;

const mongoURL = process.env.MONGODB_CONNECTION_STRING || "";
const mainDB = async () => {
  await mongoose.connect(mongoURL);
  console.log(`Connected to ${mongoURL}`);
};
mainDB().catch((err) => console.log(err));

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.use("/tags", tagsRouter);
app.use("/listings", listingsRouter);
app.use("/questions", questionRouter);
app.use("/meetings", meetingRouter);
app.use("/emails", emailRouter);

app.listen(port, () => {
  console.log(`ListKing app listening on port ${port}`);
});
