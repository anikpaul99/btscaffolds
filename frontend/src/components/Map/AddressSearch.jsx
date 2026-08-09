"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MapPin, Search } from "lucide-react";
import { setAddress } from "../features/scaffold/scaffoldSlice";
import { Input } from "../ui/Input";

export const AddressSearch = () => {
  const dispatch = useDispatch();
  const address = useSelector((state) => state.scaffold.customer.address);
  const [inputValue, setInputValue] = useState(address || "");

  const handleSearch = () => {
    if (inputValue.trim()) {
      dispatch(setAddress(inputValue));
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="w-full flex gap-2">
      <div className="flex-1 relative">
        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
        <input
          type="text"
          placeholder="Search address..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          className="w-full pl-10 pr-4 py-2 bg-[#F3F3F5] border-0 text-gray-900 placeholder-gray-500 shadow-md hover:shadow-lg transition-shadow rounded-lg focus:ring-2 focus:ring-[#FF792D] focus:outline-none"
        />
      </div>
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-[#FF792D] hover:bg-[#FF6B1A] text-white rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2 font-semibold"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </div>
  );
};