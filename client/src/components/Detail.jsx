import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import moment from "moment";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWarehouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import "../App.css";
import Accordian from "./Accordian";
import Carousel from "./Carousel";
import map from "../assets/goodyear.jpg";
import MortgagePayment from "./MortgagePayment";

const Detail = () => {
  const { listingId } = useParams();

  const textAreaRef = useRef();

  const [listing, setListing] = useState({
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
  });

  const [questionForm, setQuestionForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    question: "",
  });

  const [sendEmail, setSendEmail] = useState({
    toEmail: "",
    fromEmail: "",
    fullName: "",
    message: "",
    address: "",
  });
  const navigate = useNavigate();

  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const getListing = async () => {
      const listingData = await axios.get(
        `${import.meta.env.VITE_SERVER_URL}/listings/detail/${listingId}`
      );

      const myListing = listingData.data[0];
      setListing({ ...myListing });
    };
    getListing();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const questionObj = {
      fullName: questionForm.fullName,
      email: questionForm.email,
      phone: questionForm.phone,
      question: questionForm.question,
      address: address,
    };
    const addQuestion = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/questions`,
      questionObj
    );
    console.log(addQuestion);
    toast.success("An agent will contact you promptly!", {
      position: "top-right",
      autoClose: 5000,
      closeOnClick: true
    })
  };

  const handleSubmit2 = async (e) => {
    e.preventDefault();
    const emailObj = {
      toEmail: sendEmail.toEmail,
      fromEmail: sendEmail.fromEmail,
      fullName: sendEmail.fullName,
      message: message,
    };

    const addEmail = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/emails`,
      emailObj
    );
    console.log(addEmail);
    toast.success("Your email has been sent!", {
      position: "top-right",
      autoClose: 5000,
      closeOnClick: true
    })
  };

  const postTime = moment(listing.dateListed);
  const now = moment();
  const timeAgo = Math.floor(moment.duration(now.diff(postTime)).asDays());

  const dollar = listing.price.replace(",", "");

  const housePrice = parseInt(dollar);
  // console.log("housePrice", housePrice)

  const pricePerSqftEquation = housePrice / `${listing.sqftHouse}`;
  // console.log("pricePerSqftEquation", pricePerSqftEquation)

  const pricePerSqft = pricePerSqftEquation.toFixed(0);
  // console.log("pricePerSqft", pricePerSqft)
  let testmessage = "";
  testmessage = `${listing.address.street}, ${listing.address.city}, ${listing.address.state}, ${listing.address.zip}`;
  let testmessage2 = "Hi! Check out this property I found on ListKing.com: ";
  const message2 = testmessage2 + testmessage;
  const message = message2;

  const address = `${listing.address.street}, ${listing.address.city}, ${listing.address.state}, ${listing.address.zip}`;

  return (
    <>
      <div>
        
      </div>
      <div className=" w-1/2 m-auto grid grid-cols-5 gap-1 test">
        <div className="col-span-4">
          <Carousel images={listing.images} listing={listing} />
        </div>
        <div className="grid gap-1 ">
          <div>
            <img
              className="h-32 w-full rounded-lg rounded-l-none rounded-b-none"
              src={
                new URL(`../assets/${listing.images[0]}`, import.meta.url).href
              }
              alt=""
            />
          </div>
          <div>
            <img
              className="h-32 w-full rounded-lg rounded-l-none rounded-b-none rounded-t-none"
              src={
                new URL(`../assets/${listing.images[1]}`, import.meta.url).href
              }
              alt=""
            />
          </div>
          <div>
            <img
              className="h-32 w-full rounded-lg rounded-l-none rounded-t-none"
              src={
                new URL(`../assets/${listing.images[2]}`, import.meta.url).href
              }
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="w-1/2 m-auto testStick">
        <div className="flex flex-col p-2">
          <div className="flex flex-row text-lg items-baseline text-[#374151] pb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="green"
              className="pr-1 pt-1 bi bi-circle-fill"
              viewBox="0 0 16 16"
            >
              <circle cx="8" cy="8" r="8" />
            </svg>
            House for sale
          </div>
          <div className=" flex flex-row gap-4 items-baseline">
            <div className="text-4xl font-bold   text-[#374151] pb-6">
              ${listing.price}
            </div>
            <div className="text-base pl-3 underline underline-offset-auto">
              <MortgagePayment listing={listing} />
            </div>
          </div>
          <img className="map h-56 w-56 shadow" src={map} />
          <div className="flex flex-row gap-4">
            <div>
              <strong>{listing.bedrooms}</strong> bed
            </div>
            <div>
              <strong>{listing.bathrooms}</strong> bath
            </div>
            <div>
              <strong>{listing.sqftHouse}</strong> sqft
            </div>
            <div>
              <strong>{listing.sqftLot}</strong> sqft lot
            </div>
          </div>
          <div className="text-base pt-5 pb-6">
            {listing.address.street}, {listing.address.city},{" "}
            {listing.address.state} {listing.address.zip}
          </div>
          <div className="grid grid-cols-3 w-3/4 ">
            <div className="grid ">
              <div className="flex flex-row ">
                <svg
                  className="mt-3 ml-0.5 w-6 h-6 text-gray-800 dark:text-white"
                  // aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"
                  />
                </svg>

                <div className="flex flex-col ml-2">
                  <h5 className="font-medium">Single Family</h5>
                  <h6 className="text-sm">Property Type</h6>
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="flex flex-row ml-3">
                <svg
                  className="mt-3 w-6 h-6 text-gray-800 dark:text-white"
                  // aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 10h16m-8-3V4M7 7V4m10 3V4M5 20h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Zm3-7h.01v.01H8V13Zm4 0h.01v.01H12V13Zm4 0h.01v.01H16V13Zm-8 4h.01v.01H8V17Zm4 0h.01v.01H12V17Zm4 0h.01v.01H16V17Z"
                  />
                </svg>

                <div className="flex flex-col ml-3">
                  <h5 className="font-medium">{timeAgo} days</h5>
                  <h6 className="text-sm">On ListKing.com</h6>
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="flex flex-row ml-3">
                <svg
                  className="mt-3 w-6 h-6 text-gray-800 dark:text-white"
                  // aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 7H7m2 3H7m2 3H7m4 2v2m3-2v2m3-2v2M4 5v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-9a1 1 0 0 1-1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1Z"
                  />
                </svg>
                <div className="flex flex-col ml-3">
                  <h5 className="font-medium">${pricePerSqft}</h5>
                  <h6 className="text-sm">Price per sqft</h6>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 w-3/4 mt-5">
            <div className="grid ">
              <div className="flex flex-row ">
                <FontAwesomeIcon className="mt-3 ml-1" icon={faWarehouse} />
                <div className="flex flex-col ml-3">
                  <h5 className="font-medium">{listing.garage} car</h5>
                  <h6 className="text-sm">Garage</h6>
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="flex flex-row ml-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="currentColor"
                  className="mt-3 bi bi-hammer"
                  viewBox="0 0 16 16"
                >
                  <path d="M9.972 2.508a.5.5 0 0 0-.16-.556l-.178-.129a5 5 0 0 0-2.076-.783C6.215.862 4.504 1.229 2.84 3.133H1.786a.5.5 0 0 0-.354.147L.146 4.567a.5.5 0 0 0 0 .706l2.571 2.579a.5.5 0 0 0 .708 0l1.286-1.29a.5.5 0 0 0 .146-.353V5.57l8.387 8.873A.5.5 0 0 0 14 14.5l1.5-1.5a.5.5 0 0 0 .017-.689l-9.129-8.63c.747-.456 1.772-.839 3.112-.839a.5.5 0 0 0 .472-.334" />
                </svg>
                <div className="flex flex-col ml-4">
                  <h5 className="font-medium">{listing.yearBuilt}</h5>
                  <h6 className="text-sm">Year Built</h6>
                </div>
              </div>
            </div>
            <div className="grid">
              <div className="flex flex-row ml-3">
                <div className="flex flex-col ml-3"></div>
              </div>
            </div>
          </div>
          <div className=" text-lg   text-[#374151] mt-5 mb-5 pt-5 flex flex-row gap-4">
            <button
              data-modal-target="crud-modal"
              data-modal-toggle="crud-modal"
              className="block text-white bg-black border border-black font-medium rounded-full text-sm px-5 py-2.5 text-center"
              type="button"
            >
              Ask a question
            </button>
            <Link
              data-modal-target="crud-modal-2"
              data-modal-toggle="crud-modal-2"
              className="block text-black bg-white-700 border border-black font-medium rounded-full text-sm px-5 py-2.5 text-center "
              type="button"
            >
              Share this home
            </Link>
          </div>
        </div>
        <Accordian />
      </div>

      {/* ASK A QUESTION MODAL */}
      <div
        id="crud-modal"
        tabIndex="-1"
        // aria-hidden="true"
        className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative p-4 w-full max-w-md max-h-full">
          {/* <!-- Modal content --> */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* <!-- Modal header --> */}
            <div className="flex items-center justify-between pt-4 md:pr-5  rounded-t dark:border-gray-600">
              <h3 className="pl-5 text-2xl font-bold text-gray-900 dark:text-white">
                Ask a question
              </h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-toggle="crud-modal"
              >
                <svg
                  className="w-3 h-3"
                  // aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>
            <div className="m-2"></div>
            <div className="flex items-center justify-left pl-5   rounded-t dark:border-gray-600"></div>
            {/* <!-- Modal body --> */}
            <form onSubmit={handleSubmit} className="p-4 md:p-5">
              <div className="grid gap-4 mb-4 grid-cols-2">
                <div className="col-span-2">
                  <img
                    className="w-full border rounded-lg"
                    src={
                      new URL(`../assets/${listing.images[0]}`, import.meta.url)
                        .href
                    }
                  />
                  <input
                    value={questionForm.fullName}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        fullName: e.target.value,
                      })
                    }
                    type="text"
                    name="name"
                    id="name"
                    className="mt-5 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                    placeholder="Full name*"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <input
                    value={questionForm.email}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        email: e.target.value,
                      })
                    }
                    type="text"
                    name="email"
                    id="email"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                    placeholder="Email*"
                    required=""
                  />
                </div>
                <div className="col-span-2">
                  <input
                    value={questionForm.phone}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        phone: e.target.value,
                      })
                    }
                    type="text"
                    name="phone"
                    id="phone"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                    placeholder="Phone*"
                    required=""
                  />
                </div>
                <div className="col-span-2">
                  <textarea
                    value={questionForm.question}
                    onChange={(e) =>
                      setQuestionForm({
                        ...questionForm,
                        question: e.target.value,
                      })
                    }
                    id="question"
                    rows="4"
                    className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="How can an agent help?"
                  ></textarea>
                </div>
              </div>
              <button
                data-modal-toggle="crud-modal"
                type="submit"
                className="text-white inline-flex items-center block text-white bg-black border border-black font-medium rounded-full text-sm px-5 py-2.5 text-center"
              >
                Email agent
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* EMAIL TO A FRIEND MODAL */}
      <div
        id="crud-modal-2"
        tabIndex="-1"
        // aria-hidden="true"
        className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative p-4 w-auto max-h-full">
          {/* <!-- Modal content --> */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* <!-- Modal header --> */}
            <div className="flex items-center justify-between pt-4 md:pr-5  rounded-t dark:border-gray-600">
              <h3 className="pl-5 text-2xl font-bold text-gray-900 dark:text-white">
                Email to your friends
              </h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-toggle="crud-modal-2"
              >
                <svg
                  className="w-3 h-3"
                  // aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 14 14"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                  />
                </svg>
                <span className="sr-only">Close modal</span>
              </button>
            </div>
            <div className="flex flex-row">
              <img
                className="ml-5 mt-5 mr-10 max-w-40 rounded-lg"
                src={
                  new URL(`../assets/${listing.images[0]}`, import.meta.url)
                    .href
                }
              />
              <div className="flex flex-col mt-8">
                <p>${listing.price}</p>
                <p className="text-xs">
                  {listing.bedrooms} bed | {listing.bathrooms} bath |{" "}
                  {listing.sqftHouse} sqft
                </p>
                <p className="text-xs">{listing.address.street}</p>
                <p className="text-xs">
                  {listing.address.city}, {listing.address.state}{" "}
                  {listing.address.zip}
                </p>
              </div>
            </div>

            {/* <!-- Modal body --> */}
            <form onSubmit={handleSubmit2} className="p-4 ">
              <div className="grid gap-2 mb-4 ">
                <div className="col-span-2">
                  <h6 className="mb-1 text-sm  text-gray-900 dark:text-white">
                    To
                  </h6>
                  <input
                    value={sendEmail.toEmail}
                    onChange={(e) =>
                      setSendEmail({
                        ...sendEmail,
                        toEmail: e.target.value,
                      })
                    }
                    type="text"
                    name="name"
                    id="name"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                    placeholder="Seperate emails with a comma"
                    required=""
                  />
                </div>

                <div className="flex flex-row">
                  <div className="flex flex-col mr-2 ">
                    <h6 className="mb-1 text-sm text-gray-900 dark:text-white">
                      From
                    </h6>

                    <input
                      value={sendEmail.fromEmail}
                      onChange={(e) =>
                        setSendEmail({
                          ...sendEmail,
                          fromEmail: e.target.value,
                        })
                      }
                      type="text"
                      name="name"
                      id="name"
                      className="w-72 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Enter your email"
                      required=""
                    />
                  </div>
                  <div className="flex flex-col ">
                    <h6 className="mb-1 text-sm  text-gray-900 dark:text-white">
                      Name
                    </h6>

                    <input
                      value={sendEmail.fullName}
                      onChange={(e) =>
                        setSendEmail({
                          ...sendEmail,
                          fullName: e.target.value,
                        })
                      }
                      type="text"
                      name="name"
                      id="name"
                      className="w-72 bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                      placeholder="Enter your full name"
                      required=""
                    />
                  </div>
                </div>
                <div className="col-span-2"></div>
                <div className="col-span-2">
                  <h6 className="mb-1 text-sm text-gray-900 dark:text-white">
                    Message
                  </h6>

                  <textarea
                    id="message"
                    name="message"
                    rows="2"
                    className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    ref={textAreaRef}
                    value={message}
                    onChange={(e) =>
                      setSendEmail({
                        ...sendEmail,
                        message: e.target.value,
                      })
                    }
                    placeholder=""
                  ></textarea>
                </div>
              </div>
              <div className="flex flex-row-reverse">
                <button
                  data-modal-toggle="crud-modal-2"
                  type="submit"
                  className="text-white inline-flex items-center block text-white bg-black border border-black font-medium rounded-full text-sm px-5 py-2.5 text-center"
                >
                  Send
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Detail;
