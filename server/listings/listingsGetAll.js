import listingsModel from "./listingsModel.js";

const listingsGetAll = async (req, res) => {
  const listings = await listingsModel.find();
  console.log("listings", listings);
  res.status(200).json({ success: true, listings: listings });
};

export default listingsGetAll;
