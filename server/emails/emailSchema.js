import mongoose from "mongoose";

const Schema = mongoose.Schema;

const emailSchema = new Schema({
  toEmail: String,
  fromEmail: String,
  fullName: String,
  message: String,
});

export default emailSchema;
