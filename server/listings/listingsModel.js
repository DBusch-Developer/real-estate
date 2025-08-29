import mongoose from "mongoose";
import listingsSchema from "./listingsSchema.js";

listingsSchema.set("toJSON", {
  transform: (doc, ret, options) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
  },
});

const listingsModel = mongoose.model("Listings", listingsSchema);

export default listingsModel;
