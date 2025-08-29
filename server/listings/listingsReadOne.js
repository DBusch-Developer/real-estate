import listingsModel from "./listingsModel.js";

const listingsReadOne = async (req, res) => {
  const { id } = req.params;
  const listing = await listingsModel.find({ _id: id });
  res.status(200).json(listing);
};



export default listingsReadOne;
