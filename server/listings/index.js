import express from "express";
import listingsCreate from "./listingsCreate.js";
import listingsReadMany from "./listingsReadMany.js";
import listingsReadOne from "./listingsReadOne.js";
import listingsSearch from "./listingsSearch.js";
import listingsGetAll from "./listingsGetAll.js";

const listingsRouter = express.Router();

listingsRouter.post("/", listingsCreate);
listingsRouter.get("/", listingsGetAll)
listingsRouter.get("/:listingType", listingsReadMany);
listingsRouter.get("/search/:location", listingsSearch);
listingsRouter.get("/detail/:id", listingsReadOne);

export default listingsRouter;
