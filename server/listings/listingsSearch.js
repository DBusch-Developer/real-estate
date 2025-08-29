import listingsModel from "./listingsModel.js";

const listingsSearch = async (req, res) => {
  const { location } = req.params
  const [ city, state ] = location.split(", ")
  console.log(location, city, state)
  if (city.length > 0 && state.length > 0) {
    const listings = await listingsModel.find({ "address.city": city, "address.state": state })
    console.log("listings", listings)
    res.status(200).json({ "success": true, "listings": listings })
  }
  else {
    res.status(200).json({ "success": true, "listings": [] })
  }
}

export default listingsSearch;
