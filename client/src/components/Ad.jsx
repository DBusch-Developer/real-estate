import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import listKingLogo from "../assets/listking.jpg";

const Ad = () => {
  const [scheduleMeeting, setScheduleMeeting] = useState({
    fullName: "",
    email: "",
    time: "",
    date: "",
  });

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(scheduleMeeting);
    const addMeeting = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/meetings`,
      scheduleMeeting
    );
    toast.success("An agent will contact you promptly!", {
      position: "top-right",
      autoClose: 2000,
      closeOnClick: true,
    });
  };

  return (
    <>
      <div className="ad mb-5 relative w-3/4 left-1/2 -translate-x-1/2 border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
        <div className="grid grid-cols-3 ad-flex justify-between items-center">
          <div className="p-5">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              Selling? Get free proposals from agents in your area.
            </h1>
            <p>Find a trusted expert. No obligations.</p>
          </div>

          <div className="">
            <a
              href="#"
              className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow md:flex-row  hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
            >
              <img
                className="object-cover rounded-t-lg h-48 w-32 md:rounded-none md:rounded-s-lg"
                src={new URL(`../assets/janedoe.jpg`, import.meta.url).href}
                alt=""
              />
              <div className="flex flex-col  p-3 leading-normal">
                <h6 className="mb-2  font-bold tracking-tight text-gray-900 dark:text-white">
                  Wendy
                </h6>
                <p className="mb-3 text-sm font-normal text-gray-700 dark:text-gray-400">
                  "Hello! I understand that finding the right home is a
                  significant decision, and I'm here to help you navigate this
                  process. I've worked with many clients who have similar needs
                  and preferences to yours, and I'm confident that I can assist
                  you in finding the perfect home."
                </p>
              </div>
            </a>
          </div>

          <div>
            <div className="p-5 justify-center ml-32">
              <Link
                type="button"
                data-modal-target="crud-modal"
                data-modal-toggle="crud-modal"
                to="/"
                className="mt-4 mb-4 inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-red-700 rounded-lg hover:bg-red-800  dark:bg-red-600 dark:hover:bg-red-700 "
              >
                Schedule a meeting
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

              <Link
                reloadDocument
                to="/"
                className="flex items-center space-x-3 rtl:space-x-reverse mt-5"
              >
                <img src={listKingLogo} className="h-8" alt="ListKing" />
                <span className="listking self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
                  ListKing.com
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div
        id="crud-modal"
        tabIndex="-1"
        aria-hidden="true"
        className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
      >
        <div className="relative p-4 w-full max-w-md max-h-full">
          {/* <!-- Modal content --> */}
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* <!-- Modal header --> */}
            <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Schedule a meeting
              </h3>
              <button
                type="button"
                className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                data-modal-toggle="crud-modal"
              >
                <svg
                  className="w-3 h-3"
                  aria-hidden="true"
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
            {/* <!-- Modal body --> */}
            <form onSubmit={handleSubmit} className="p-4">
              <div className="grid gap-4 mb-1 grid-cols-2">
                <div className="col-span-2">
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Name
                  </label>
                  <input
                    value={scheduleMeeting.fullName}
                    onChange={(e) =>
                      setScheduleMeeting({
                        ...scheduleMeeting,
                        fullName: e.target.value,
                      })
                    }
                    type="text"
                    name="name"
                    id="name"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                    placeholder="Type your name here"
                    required=""
                  />
                </div>
                <div className="col-span-2">
                  <label
                    htmlFor="name"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Email
                  </label>
                  <input
                    value={scheduleMeeting.email}
                    onChange={(e) =>
                      setScheduleMeeting({
                        ...scheduleMeeting,
                        email: e.target.value,
                      })
                    }
                    type="text"
                    name="email"
                    id="email"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                    placeholder="Type your email here"
                    required=""
                  />
                </div>

                <div className=" col-span-2">
                  <button
                    type="button"
                    data-modal-target="timepicker-modal"
                    data-modal-toggle="timepicker-modal"
                    className="text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 focus:ring-4 focus:outline-none focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:focus:ring-gray-600 dark:bg-gray-800 dark:border-gray-700 dark:text-white dark:hover:bg-gray-700"
                  >
                    <svg
                      className="w4 h-4 me-1"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4a1 1 0 1 0-2 0v4a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414L13 11.586V8Z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Schedule appointment
                  </button>
                </div>
                <div
                  id="timepicker-modal"
                  tabIndex="-1"
                  aria-hidden="true"
                  className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
                >
                  <div className="relative p-4 w-full max-w-[23rem] max-h-full">
                    {/* <!-- Modal content --> */}
                    <div className="relative bg-white rounded-lg shadow dark:bg-gray-800">
                      {/* <!-- Modal header --> */}
                      <div className="flex items-center justify-between p-4 border-b rounded-t dark:border-gray-600">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Schedule an appointment
                        </h3>
                        <button
                          type="button"
                          className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm h-8 w-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
                          data-modal-toggle="timepicker-modal"
                        >
                          <svg
                            className="w-3 h-3"
                            aria-hidden="true"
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
                      {/* <!-- Modal body --> */}
                      <div className="p-4 pt-0">
                        <div
                          inline-datepicker="true"
                          datepicker-autoselect-today="true"
                          className="datepicker mx-auto sm:mx-0 flex justify-center my-5 [&>div>div]:shadow-none [&>div>div]:bg-gray-50 [&_div>button]:bg-gray-50"
                          selected={scheduleMeeting.date}
                          onChange={(e) =>
                            setScheduleMeeting({
                              ...scheduleMeeting,
                              date: e.target.value,
                            })
                          }
                        ></div>
                        <label className="text-sm font-medium text-gray-900 dark:text-white mb-2 block">
                          Pick your time
                        </label>
                        <ul
                          id="timetable"
                          className="grid w-full grid-cols-3 gap-2 mb-5"
                        >
                          <li>
                            <input
                              type="radio"
                              id="10-am"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "10-am",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="10-am"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              10:00 AM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="10-30-am"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "10-30-am",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="10-30-am"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              10:30 AM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="11-am"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "11-am",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="11-am"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              11:00 AM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="11-30-am"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "11-30-am",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="11-30-am"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              11:30 AM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="12-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "12-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="12-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              12:00 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="12-30-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "12-30-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="12-30-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              12:30 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="1-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "1-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="1-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              01:00 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="1-30-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "1-30-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="1-30-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              01:30 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="2-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "2-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="2-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              02:00 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="2-30-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "2-30-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="2-30-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              02:30 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="3-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "3-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="3-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              03:00 PM
                            </label>
                          </li>
                          <li>
                            <input
                              type="radio"
                              id="3-30-pm"
                              value={scheduleMeeting.time}
                              onChange={(e) =>
                                setScheduleMeeting({
                                  ...scheduleMeeting,
                                  time: "3-30-pm",
                                })
                              }
                              className="hidden peer"
                              name="timetable"
                            />
                            <label
                              htmlFor="3-30-pm"
                              className="inline-flex items-center justify-center w-full px-2 py-1 text-sm font-medium text-center hover:text-gray-900 dark:hover:text-white bg-white dark:bg-gray-800 border rounded-lg cursor-pointer text-gray-500 border-gray-200 dark:border-gray-700 dark:peer-checked:border-blue-500 peer-checked:border-blue-700 dark:hover:border-gray-600 dark:peer-checked:text-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:peer-checked:bg-blue-900"
                            >
                              03:30 PM
                            </label>
                          </li>
                        </ul>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            data-modal-hide="timepicker-modal"
                            type="button"
                            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800"
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            data-modal-hide="timepicker-modal"
                            className="py-2.5 px-5 mb-2 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
                          >
                            Discard
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-span-2">
                  <label
                    htmlFor="description"
                    className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >
                    Comments
                  </label>
                  <textarea
                    value={scheduleMeeting.comments}
                    onChange={(e) =>
                      setScheduleMeeting({
                        ...scheduleMeeting,
                        comments: e.target.value,
                      })
                    }
                    id="description"
                    rows="4"
                    className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="Write here"
                  ></textarea>
                </div>
                <div className=" col-span-2">
                  <button
                    data-modal-toggle="crud-modal"
                    type="submit"
                    className="pr-9 pl-9 text-white inline-flex items-centerblock text-white bg-black border border-black font-medium rounded-full text-sm px-5 py-2.5 text-center"
                  >
                    Schedule a meeting
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Ad;
