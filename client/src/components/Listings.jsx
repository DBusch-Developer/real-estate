import { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";

const Listings = () => {
  // const { tag } = useParams();

  // const [listings, setListings] = useState([]);

  // useEffect(() => {
  //   const getListingsByTag = async () => {
  //     // Convert tag
  //     const tagArray = tag.split("-");
  //     const parsedArray = tagArray.map(
  //       (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  //     );
  //     const parsedTags = parsedArray.join(" ");
  //     console.log(parsedTags)

  //     // Get data
  //     const getListings = await axios.get(
  //       `${import.meta.env.VITE_SERVER_URL}/listings/${parsedTags}`
  //     );
  //     setListings(getListings.data.listings);
  //   };
  //   getListingsByTag();
  // }, []);

  // const tagArray = tag.split("-");
  // const parsedArray = tagArray.map(
  //   (text) => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  // );
  // const parsedTags = parsedArray.join(" ");

  const [listings, setListings] = useState([]);

  useEffect(() => {
    const getAllListings = async () => {
      const getListings = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/listings`
      );

      setListings(getListings.data.listings);
    };
    getAllListings();
  }, []);



  return (
    <>
      <div className="test1">
        <h2 className="ml-12 text-4xl font-extrabold text-black-800">
          Most Viewed
        </h2>
        <div className="m-4 grid grid-cols-4 gap-4">
          {/* {listings
            .filter((listing) => listing.views > 500)
            .map((listing) => (
              <div
                key={listing.id}
                className="m-auto m-2 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 mt-10 mb-5"
              >
                <img
                  className="rounded-t-lg"
                  src={
                    new URL(`../assets/${listing.image}`, import.meta.url).href
                  }
                  alt=""
                />

                <div className="p-3">
                  <h2 className="text-black font-bold text-lg">
                    ${listing.price}
                  </h2>
                  <p className="text-black">
                    <strong>{listing.bedrooms}</strong> bds |
                    <strong>{listing.bathrooms}</strong> ba |
                    <strong>{listing.sqftHouse}</strong> sqft | Active
                  </p>
                  <p className="text-black">{listing.address.street}</p>
                  <p className="text-black">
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
            ))} */}
             {listings
            .sort((a, b) => b.views - a.views).slice(0, 16)
            .map((listing) => (
              <div
                key={listing.id}
                className="m-auto m-2 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 mt-10 mb-5"
              >
                <img
                  className="rounded-t-lg"
                  src={
                    new URL(`../assets/${listing.image}`, import.meta.url).href
                  }
                  alt=""
                />

                <div className="p-3">
                  <h2 className="text-black font-bold text-lg">
                    ${listing.price}
                  </h2>
                  <p className="text-black">
                    <strong>{listing.bedrooms}</strong> bds |{" "}
                    <strong>{listing.bathrooms}</strong> ba |{" "}
                    <strong>{listing.sqftHouse}</strong> sqft | Active
                  </p>
                  <p className="text-black">{listing.address.street}</p>
                  <p className="text-black">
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

export default Listings;
