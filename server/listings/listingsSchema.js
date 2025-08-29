import mongoose from "mongoose";

const Schema = mongoose.Schema;

const listingsSchema = new Schema({
  address: { street: String, city: String, state: String, zip: Number },
  tags: [],
  image: [],
  images: [],
  price: String,
  bedrooms: String,
  bathrooms: String,
  sqftHouse: String,
  sqftLot: String,
  garage: String,
  yearBuilt: String,
  listingAgent: {
    firstName: String,
    lastName: String,
    phone: String,
    brokerage: String,
  },
  dateListed: Date,
  views: Number,
  featured: Boolean,
});

export default listingsSchema;
