import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

// const featuredHomes = [
//   {
//     id: "1",
//     address: "123 Main St, Anytown, USA",
//     tags: ["New Listings", "Reduced Price", "Tubular"],
//     image: ["home5.jpg"],
//     images: ["home5.jpg", "home2.jpg", "home2.jpg"],
//     price: 750000,
//     bedrooms: 4,
//     bathrooms: 3,
//     sqftHouse: 3000,
//     sqftLot: 10000,
//     garage: true,
//     yearBuilt: 2005,
//     listingAgent: "John Doe",
//     dateListed: "2021-09-01",
//     views: 150,
//     recentlyViewed: ["user123", "user456"],
//     featured: true,
//   },
//   {
//     id: "2",
//     address: "456 Elm St, Anytown, USA",
//     tags: ["cozy", "quaint", "historic"],
//     image: ["home2.jpg"],
//     images: ["home2.jpg", "home2.jpg", "home2.jpg"],
//     price: 300000,
//     bedrooms: 3,
//     bathrooms: 2,
//     sqftHouse: 1500,
//     sqftLot: 5000,
//     garage: false,
//     yearBuilt: 1920,
//     listingAgent: "Jane Smith",
//     dateListed: "2021-08-15",
//     views: 80,
//     recentlyViewed: ["user789", "user101"],
//     featured: true,
//   },
//   {
//     id: "3",
//     address: "789 Oak St, Anytown, USA",
//     tags: ["eco-friendly", "sustainable", "energy-efficient"],
//     image: ["home3.jpg"],
//     images: ["home2.jpg", "home2.jpg", "home2.jpg"],
//     price: 450000,
//     bedrooms: 3,
//     bathrooms: 2,
//     sqftHouse: 2000,
//     sqftLot: 7000,
//     garage: true,
//     yearBuilt: 2010,
//     listingAgent: "Emily Johnson",
//     dateListed: "2021-07-20",
//     views: 120,
//     recentlyViewed: ["user234", "user567"],
//     featured: true,
//   },
//   {
//     id: "4",
//     address: "101 Pine St, Anytown, USA",
//     tags: ["family-friendly", "safe", "quiet"],
//     image: ["home4.jpg"],
//     images: ["home2.jpg", "home2.jpg", "home2.jpg"],
//     price: 350000,
//     bedrooms: 3,
//     bathrooms: 2,
//     sqftHouse: 1800,
//     sqftLot: 6000,
//     garage: false,
//     yearBuilt: 1995,
//     listingAgent: "Michael Brown",
//     dateListed: "2021-06-10",
//     views: 90,
//     recentlyViewed: ["user345", "user678"],
//     featured: true,
//   },
// ];

const Featured = () => {
  const [listings, setListings] = useState([
    {
      address: { street: "", city: "", state: "", zip: "" },
      tags: [],
      image: [],
      images: [],
      price: "",
      bedrooms: "",
      bathrooms: "",
      sqftHouse: "",
      sqftLot: "",
      garage: "",
      yearBuilt: "",
      listingAgent: {
        firstName: "",
        lastName: "",
        phone: "",
        brokerage: "",
      },
      dateListed: new Date(),
      views: "",
      featured: false,
    },
  ]);

  useEffect(() => {
    const getListingsByLocation = async () => {
      // Get data
      const getListings = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/listings`
      );
      setListings(getListings.data.listings);
    };
    getListingsByLocation();
  }, []);
  return (
    <>
      <h2 className="text-4xl font-extrabold text-slate-800">Featured Homes</h2>
      <div className="grid grid-cols-4 gap-4">
        {listings.map((home) =>
          home.featured == true ? (
            <div
              key={home.id}
              className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 mt-10 mb-5"
            >
              <Link reloadDocument to={`/listings/detail/${home.id}`}>
                <img
                  className="rounded-t-lg"
                  src={new URL(`../assets/${home.image}`, import.meta.url).href}
                  alt=""
                />
              </Link>
              <div className="p-3">
                <h2 className="text-black font-bold text-lg">${home.price}</h2>
                <p className="text-black">
                  <strong>{home.bedrooms}</strong> bds | 
                  {" "}<strong>{home.bathrooms}</strong> ba | 
                  {" "}<strong>{home.sqftHouse.toLocaleString("en-US")}</strong> sqft
                  | Active
                </p>
                <p className="text-black">{home.address.street}</p>
                <p className="text-black">
                  {home.address.city}, {home.address.state} {home.address.zip}
                </p>
                <p className="text-black">{home.listingAgent.brokerage}</p>
                <p className="text-black">
                  {home.listingAgent.firstName} {home.listingAgent.lastName}{" "}
                  {home.listingAgent.phone}
                </p>
              </div>
            </div>
          ) : null
        )}
      </div>
    </>
  );
};

export default Featured;
