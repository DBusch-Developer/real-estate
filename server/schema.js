import Featured from "../client/src/components/Featured";

const homeSchema = {
  address: {
    street1: String,
    street2: String,
    city: String,
    state: String,
    zipCode: String,
  },
  tags: [],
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
  recentlyViewed: Boolean,
  featured: Boolean
};


const tagsSchema = {
  name: String,
  count: Number,
  image: String,
  link: String
}