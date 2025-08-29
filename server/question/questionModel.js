import mongoose from "mongoose";
import questionSchema from "./questionSchema.js";

questionSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  },
});

const questionModel = mongoose.model("Question", questionSchema);

export default questionModel;
