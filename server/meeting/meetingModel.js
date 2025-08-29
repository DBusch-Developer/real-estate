import mongoose from "mongoose";
import meetingSchema from "./meetingSchema.js";

meetingSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  },
});

const meetingModel = mongoose.model("Meeting", meetingSchema);

export default meetingModel;
