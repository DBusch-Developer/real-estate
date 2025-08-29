import mongoose from "mongoose";

const Schema = mongoose.Schema;

const questionSchema = new Schema({
  fullName: String,
  email: String,
  phone: String,
  question: String,
  address: String,
});

export default questionSchema;
