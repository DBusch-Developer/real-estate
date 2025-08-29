import listingsModel from "./listingsModel.js";

const listingsReadMany = async (req, res) => {
  const { listingType } = req.params;
  console.log(listingType);
  let searchObj = {};
  if (listingType === "Featured") {
    searchObj = { featured: true };
  } else {
    searchObj = { tags: [listingType] };
  }

  const listings = await listingsModel.find(searchObj);
  console.log("listings", listings);
  res.status(200).json({ success: true, listings: listings });
};

export default listingsReadMany;
