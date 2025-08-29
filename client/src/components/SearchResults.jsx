import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

const SearchResults = () => {
  const { location } = useParams();
 console.log(location)
  const [listings, setListings] = useState([]);

  useEffect(() => {
    const getListingsByLocation = async () => {
    
      // Get data
      const getListings = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/listings/search/${location}`
      );
      setListings(getListings.data.listings);
    };
    getListingsByLocation();
  }, []);



  return (
    <>
      <div className="test1">
        <h2 className="ml-12 text-4xl font-extrabold text-black-800">
          Homes in {location.replace("_", ", ")}
        </h2>
        <div className="m-4 grid grid-cols-4 gap-4">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="m-auto m-2 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 mt-10 mb-5"
            >
              <Link reloadDocument to={`/listings/detail/${listing.id}`}>
                <img
                  className="rounded-t-lg"
                  src={
                    new URL(`../assets/${listing.image}`, import.meta.url).href
                  }
                  alt=""
                />
              </Link>
              <div className="p-3">
                <h2 className="text-black font-bold text-lg">
                  ${listing.price}
                </h2>
                <p className="text-black">
                  <strong>{listing.bedrooms}</strong> bds |{" "}
                  <strong>{listing.bathrooms}</strong> ba |{" "}
                  <strong>{listing.sqftHouse}</strong> sqft | Active
                </p>
                <p className="text-black">
                  {listing.address.street}
                  
                    {listing.address.city}, {listing.address.state}{" "}
                    {listing.address.zip}
                  
                </p>
                <p className="text-black">{listing.listingAgent.brokerage}</p>
                <p className="text-black">
                  {listing.listingAgent.firstName}{" "}
                  {listing.listingAgent.lastName} {listing.listingAgent.phone}
                </p>
                <div className="flex justify-right">
                  <Link
                    reloadDocument
                    to={`/listings/detail/${listing.id}`}
                    className="inline-flex items-center mt-3 ml-1/2 px-3 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800 dark:bg-red-600 dark:hover:bg-red-700 "
                  >
                    View more
                    <svg
                      className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 14 10"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M1 5h12m0 0L9 1m4 4L9 9"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SearchResults;
