import mongoose from "mongoose";

const Schema = mongoose.Schema;

const meetingSchema = new Schema({
  fullName: String,
  email: String,
  date: String,
  time: String,
  comments: String,
});

export default meetingSchema;