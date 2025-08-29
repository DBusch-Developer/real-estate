import "dotenv/config"
import axios from "axios"

const tags = [
  {
    name: "New Listings",
    count: 355,
    image: "../assets/home5.jpg",
    link: "/new-listings",
  },
  {
    name: "Price Reduced",
    count: 242,
    image: "../assets/pricereduced.jpg",
    link: "/price-reduced",
  },
  {
    name: "Open Houses",
    count: 39,
    image: "../assets/house.jpg",
    link: "/open-houses",
  },
  {
    name: "Recently Sold",
    count: 936,
    image: "../assets/home3.jpg",
    link: "/recently-sold",
  },
  {
    name: "New Construction",
    count: 263,
    image: "../assets/3.jpg",
    link: "/new-construction",
  },
  {
    name: "New Home Communities",
    count: 24,
    image: "../assets/newhomecommunities.jpg",
    link: "/new-home-communities",
  },
  {
    name: "Land",
    count: 67,
    image: "../assets/18-4.jpg",
    link: "/land",
  },
  {
    name: "Foreclosures",
    count: 4,
    image: "../assets/12-4.jpg",
    link: "/foreclosures",
  },
];

tags.forEach(tag => {
    // console.log("tag", tag)
    const newTag = axios.post(`${process.env.HOUSE_SERVER}/tags`,tag).then(t => console.log(t.data))
})