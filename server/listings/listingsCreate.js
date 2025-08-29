import listingsModel from "./listingsModel.js";

const listingsCreate = async (req, res) => {
  const {
    address,
    tags,
    image,
    images,
    price,
    bedrooms,
    bathrooms,
    sqftHouse,
    sqftLot,
    garage,
    yearBuilt,
    listingAgent,
    dateListed,
    views,
    featured,
  } = req.body;
  // Validation goes here
  const listing = await listingsModel.create({
    address,
    tags,
    image,
    images,
    price,
    bedrooms,
    bathrooms,
    sqftHouse,
    sqftLot,
    garage,
    yearBuilt,
    listingAgent,
    dateListed,
    views,
    featured,
  });
  console.log("listing", listing);
  res.status(200).json({ "success": true, "listing": listing });
};

export default listingsCreate;
