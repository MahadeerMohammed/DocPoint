import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();

  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId);
    setDocInfo(docInfo);
  };

  const getAvailableSlots = async () => {
    // Check if docInfo exists
    if (!docInfo) {
      console.log("DocInfo not available:", docInfo);
      return;
    }

    // Initialize slots_booked if it doesn't exist
    const slotsBooked = docInfo.slots_booked || {};

    setDocSlots([]);

    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();

        const slotDate = day + "_" + month + "_" + year;
        const slotTime = formattedTime;

        // Check if slot is booked - safely handle missing slots_booked
        const isSlotAvailable =
          slotsBooked[slotDate] && slotsBooked[slotDate].includes(slotTime)
            ? false
            : true;

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Login to book appointment");
      return navigate("/login");
    }

    try {
      const date = docSlots[slotIndex][0].datetime;

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(
        backendUrl + "/api/user/book-appointment",
        { docId, slotDate, slotTime },
        { headers: { token } }
      );
      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/myappointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    getAvailableSlots();
  }, [docInfo]);

  useEffect(() => {
    console.log(docSlots);
  }, [docSlots]);

  return (
    docInfo && (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-6">
          <div className="px-4 sm:px-6 lg:px-8">
            <h1 className="text-2xl md:text-3xl font-bold">
              Book <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Appointment</span>
            </h1>
            <p className="text-slate-300 mt-1">Schedule your consultation with our expert doctors</p>
          </div>
        </div>

        <div className="px-4 sm:px-6 lg:px-8 py-12">
          {/* Doctor Details Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden mb-8">
            <div className="flex flex-col lg:flex-row">
              {/* Doctor Image */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="relative h-64 lg:h-full bg-gradient-to-br from-blue-50 to-cyan-50">
                  <img
                    className="w-full h-full object-cover"
                    src={docInfo?.image}
                    alt={docInfo.name}
                  />
                  {/* Availability Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-green-500/90 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    Available Today
                  </div>
                </div>
              </div>

              {/* Doctor Information */}
              <div className="flex-1 p-8 lg:p-12">
                {/* Doctor Name & Verification */}
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-3xl font-bold text-gray-900">Dr. {docInfo.name}</h2>
                  <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    Verified
                  </div>
                </div>

                {/* Speciality & Experience */}
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-2xl">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="font-medium">{docInfo.speciality}</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-2xl">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium">{docInfo.experience} Experience</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-700 rounded-2xl">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    </svg>
                    <span className="font-medium">{docInfo.degree}</span>
                  </div>
                </div>

                {/* About Section */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    About Doctor
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {docInfo.about}
                  </p>
                </div>

                {/* Appointment Fee */}
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl">
                  <span className="text-gray-700 font-medium">Consultation Fee:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {currencySymbol}{docInfo.fees}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Section */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Select Date & Time
            </h3>

            {/* Date Selection */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-700 mb-4">Available Dates</h4>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {docSlots.length &&
                  docSlots.map((item, index) => (
                    <div
                      onClick={() => setSlotIndex(index)}
                      className={`flex-shrink-0 text-center p-4 min-w-[80px] rounded-2xl cursor-pointer transition-all duration-300 ${
                        slotIndex === index
                          ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                          : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200"
                      }`}
                      key={index}
                    >
                      <p className="font-semibold text-sm mb-1">
                        {item[0] && daysOfWeek[item[0].datetime.getDay()]}
                      </p>
                      <p className="text-lg font-bold">
                        {item[0] && item[0].datetime.getDate()}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* Time Selection */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-700 mb-4">Available Times</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
                {docSlots.length &&
                  docSlots[slotIndex].map((item, index) => (
                    <button
                      onClick={() => setSlotTime(item.time)}
                      className={`p-3 rounded-xl font-medium transition-all duration-300 ${
                        item.time === slotTime
                          ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                          : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200"
                      }`}
                      key={index}
                    >
                      {item.time}
                    </button>
                  ))}
              </div>
            </div>

            {/* Book Button */}
            <div className="flex justify-center">
              <button
                onClick={bookAppointment}
                disabled={!slotTime}
                className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-12 py-4 rounded-2xl font-bold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book Appointment
                {slotTime && (
                  <span className="ml-2 px-3 py-1 bg-white/20 rounded-full text-sm">
                    {slotTime}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Related Doctors */}
          <div className="mt-12">
            <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
          </div>
        </div>
      </div>
    )
  );
};

export default Appointment;
