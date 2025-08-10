import React, { useState } from 'react'
import { FaCloudDownloadAlt } from 'react-icons/fa'

export default function Profile() {
    let [pro,setPro]=useState(true)
  return (
    <>
       <div className="min-h-screen bg-gray-100 p-4">
      <div className="text-sm text-gray-600 mb-4">
        Home / <span className="font-semibold">Profile</span>
      </div>

      <div className="flex flex-col md:flex-row bg-white rounded shadow">
        {/* Sidebar */}
        <div className="md:w-1/3 border-r p-6 flex flex-col items-center">
          <img
            src="../img.jpg" // Replace with actual image or avatar API
            alt="Admin"
            width={100}
            height={100}
            className="rounded-full"
          />
          <h2 className="text-lg font-medium mt-4">Admin</h2>

          <div className="bg-gray-100 p-4 mt-6 w-full rounded shadow">
            <h3 className="font-semibold mb-2">Contact Information</h3>
            <div className="flex items-center text-sm mb-1">
              📱 <span className="ml-2">1234567890</span>
            </div>
            <div className="flex items-center text-sm">
              📧 <span className="ml-2">xyz@gmail.com</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:w-2/3 p-6">
          <div className="flex space-x-6 border-b mb-6">
            <button className="pb-2 text-gray-600" onClick={()=>setPro(true)}>Edit Profile</button>
            <button className="pb-2 border-b-2 border-purple-600 text-purple-600 font-medium"
            onClick={()=>setPro(false)}>
              Change Password
            </button>
          </div>
          {pro ? 
         <AdminPro/>
          
            
        :
        <ChangePass/>
         }
              
              
                 </div>
      </div>

      <footer className="text-xs text-gray-600 mt-6 flex justify-between">
        <span>© 2025 WsCube Tech™. All Rights Reserved.</span>
        <span>
          Design By{' '}
          <a href="https://www.wscubetech.com" className="text-blue-600 hover:underline">
            WsCube Tech
          </a>
        </span>
      </footer>
      </div>
    

     

   </>
  )
}


let ChangePass=()=>{
    return(
        <form className="space-y-4">
            <div>
              <label className="block font-semibold mb-1">Current Password</label>
              <input
                type="password"
                placeholder="Current Password"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">New Password</label>
              <input
                type="password"
                placeholder="New Password"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button
              type="submit"
              className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
            >
              Change Password
            </button>
          </form>

    )
}

let AdminPro=()=>{
    return(
        <form className='grid grid-cols-[40%_58%] mt-[10px] gap-[20px]' >
          <div className=''>
            <div className=''>
              <p className='font-semibold block'>Choose Image</p>
              <label for="upload">
                <div className='w-[250px] h-[200px] shadow-[0px_0px_5px_1px_gray] flex flex-col items-center justify-center mt-[10px]'> 
                   <FaCloudDownloadAlt className='text-gray-400 text-[50px]' />
                  <span className='text-center'>Drag and Drop</span>
                    </div>
                   
              </label>
              <input type='file' className='hidden' id="upload" name="categoryImage"/>
            </div>
            <button className="p-[8px_15px] bg-[#7E22CE] rounded-lg text-white my-[20px]" type='submit' >Update Profile</button>
          </div>
          <div className=''>
            <div className='mb-[20px]'>
              <label className='font-semibold'>Name</label>
              <input type='text' name="profileName" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Name' required 
              />
            </div>
            <div className='mb-[20px]'>
              <label className='font-semibold'>Email</label>
              <input type='text' name="profileEmail" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Email' required
              />
            </div>
             <div className='mb-[20px]'>
              <label className='font-semibold'>Mobile Number</label>
              <input type='text' name="profileNumber" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Number' required
              />
            </div>

          </div>

        </form>
    )
}