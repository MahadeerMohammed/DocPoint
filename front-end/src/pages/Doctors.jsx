import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const specialities = [
    "General physician",
    "Gynecologist", 
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist"
  ];

  const applyFilter = () => {
    let filtered = doctors;

    // Filter by speciality
    if (speciality) {
      filtered = filtered.filter((doc) => doc.speciality === speciality);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter((doc) =>
        doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.speciality.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Sort doctors
    filtered = filtered.sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      } else if (sortBy === "fees") {
        return a.fees - b.fees;
      } else if (sortBy === "experience") {
        return parseInt(b.experience) - parseInt(a.experience);
      }
      return 0;
    });

    setFilterDoc(filtered);
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality, searchTerm, sortBy]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Compact Header */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-8">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Title Section */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                {speciality ? (
                  <>
                    <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      {speciality}
                    </span>{" "}
                    Specialists
                  </>
                ) : (
                  <>
                    Find <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Doctors</span>
                  </>
                )}
              </h1>
              <p className="text-slate-300">
                {speciality 
                  ? `Certified ${speciality.toLowerCase()}s ready to help`
                  : "Connect with certified healthcare professionals"
                }
              </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              {/* Search Input */}
              <div className="relative">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Search doctors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-3 bg-white rounded-xl border-0 focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500 w-full sm:w-64"
                />
              </div>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-white px-4 py-3 rounded-xl border-0 focus:ring-2 focus:ring-blue-500 text-gray-900 pr-10 w-full sm:w-auto"
                >
                  <option value="name">Sort by Name</option>
                  <option value="fees">Sort by Fees</option>
                  <option value="experience">Sort by Experience</option>
                </select>
                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Speciality Filters */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sticky top-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Filter by Speciality</h3>
              
              {/* Mobile Filter Toggle */}
              <button
                className="lg:hidden w-full mb-4 py-3 px-4 bg-blue-50 text-blue-600 rounded-xl font-semibold flex items-center justify-between"
                onClick={() => setShowFilter(!showFilter)}
              >
                <span>Filter Options</span>
                <svg className={`w-5 h-5 transform transition-transform ${showFilter ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className={`space-y-3 ${showFilter ? 'block' : 'hidden lg:block'}`}>
                {/* All Doctors Option */}
                <button
                  onClick={() => navigate("/doctors")}
                  className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 flex items-center gap-4 ${
                    !speciality 
                      ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                      : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full ${!speciality ? 'bg-white' : 'bg-blue-400'}`}></div>
                  <span className="font-medium">All Specialities</span>
                </button>

                {/* Speciality Options */}
                {specialities.map((spec) => (
                  <button
                    key={spec}
                    onClick={() =>
                      speciality === spec
                        ? navigate("/doctors")
                        : navigate(`/doctors/${spec}`)
                    }
                    className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 flex items-center gap-4 ${
                      speciality === spec
                        ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                        : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${speciality === spec ? 'bg-white' : 'bg-blue-400'}`}></div>
                    <span className="font-medium">{spec}</span>
                  </button>
                ))}
              </div>

              {/* Results Count */}
              <div className="mt-8 p-4 bg-slate-50 rounded-2xl">
                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">{filterDoc.length}</span> doctors found
                </p>
              </div>
            </div>
          </div>

          {/* Doctors Grid */}
          <div className="flex-1">
            {filterDoc.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
                <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filterDoc.map((doctor, index) => (
                  <div
                    key={index}
                    onClick={() => navigate(`/appointment/${doctor._id}`)}
                    className="group bg-white rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:-translate-y-2"
                  >
                    {/* Doctor Image */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50">
                      <img 
                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
                        src={doctor.image} 
                        alt={doctor.name} 
                      />
                      
                      {/* Availability Badge */}
                      <div className={`absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm ${
                        doctor.available 
                          ? 'bg-green-500/90 text-white' 
                          : 'bg-gray-500/90 text-white'
                      }`}>
                        <div className={`w-2 h-2 rounded-full ${doctor.available ? 'bg-white' : 'bg-gray-300'} animate-pulse`}></div>
                        {doctor.available ? 'Available Now' : 'Not Available'}
                      </div>

                      {/* Rating Badge */}
                      <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                        <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        <span className="text-xs font-semibold text-gray-700">4.9</span>
                      </div>
                    </div>

                    {/* Doctor Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                        Dr. {doctor.name}
                      </h3>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-1 h-4 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
                        <p className="text-gray-600 font-medium">{doctor.speciality}</p>
                      </div>
                      
                      {/* Experience & Fees */}
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {doctor.experience} exp.
                        </span>
                        <span className="font-semibold text-gray-900">${doctor.fees}</span>
                      </div>

                      {/* Book Button */}
                      <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-2xl font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:from-blue-700 hover:to-cyan-700">
                        Book Appointment
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctors;
