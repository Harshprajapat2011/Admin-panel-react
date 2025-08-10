
import React, { useState } from "react";

const CompanyProfile = () => {
  const [image, setImage] = useState(null);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Company Profile</h2>
      <p className="text-sm text-blue-600 mb-4">
        <a href="/dashboard" className="hover:underline">Dashboard</a> / Company Profile
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-lg shadow">
        {/* Image Upload */}
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 h-48 rounded-md cursor-pointer hover:bg-gray-100">
          <input type="file" className="hidden" id="imageUpload" onChange={(e) => setImage(e.target.files[0])} />
          <label htmlFor="imageUpload" className="text-gray-500 text-sm flex flex-col items-center justify-center h-full w-full">
            <svg className="w-8 h-8 mb-2 text-gray-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5V19a2 2 0 002 2h14a2 2 0 002-2v-2.5M16 3.5l-4-4-4 4M12 0v13" />
            </svg>
            Drag and drop
          </label>
        </div>

        {/* Name, Email, Mobile */}
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Name</label>
            <input type="text" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Name" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input type="email" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Email" />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Mobile Number</label>
            <input type="tel" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Mobile Number" />
          </div>
        </div>

        {/* Address */}
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-gray-700">Address</label>
          <input type="text" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Address" />
        </div>

        {/* Google Map URL */}
        <div className="md:col-span-2">
          <label className="text-sm font-medium text-gray-700">Google Map URL</label>
          <input type="url" className="w-full mt-1 border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Google Map URL" />
        </div>

        {/* Map Preview */}
        <div className="md:col-span-2">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.632296425129!2d73.02792007399198!3d26.273594787266752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39418c37b277d1c3%3A0x1412272be9646840!2sWsCube%20Tech%20-%20Upskilling%20Bharat!5e0!3m2!1sen!2sin!4v1748588238038!5m2!1sen!2sin" width="600" height="450" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 text-right">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-md font-medium">
            Update Company Profile
          </button>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
