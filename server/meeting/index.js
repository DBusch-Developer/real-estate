import express from "express";
import meetingCreate from "./meetingCreate.js";

const meetingRouter = express.Router();

meetingRouter.post("/", meetingCreate);

export default meetingRouter;
