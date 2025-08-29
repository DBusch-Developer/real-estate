import express from "express";
import questionCreate from "./questionCreate.js";

const questionRouter = express.Router();

questionRouter.post("/", questionCreate);

export default questionRouter;
