import "dotenv/config"
import { faker } from "@faker-js/faker";
import axios from "axios";
import { generateFakeListings } from "./generateFakeListing.js";

const listings = generateFakeListings(50);

listings.forEach(async (listing) => {
  const addListing = await axios.post(
    `${process.env.HOUSE_SERVER}/listings`,
    listing
  );
  console.log("addListing", addListing)
});
