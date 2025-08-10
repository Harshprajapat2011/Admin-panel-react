import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaCloudDownloadAlt } from "react-icons/fa";
import { apiBaseurl } from '../../config';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export default function AddTestimonials() {
   let navigate = useNavigate()
   let [imagePre, setImagePre] = useState('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')
   let [testName, setTestName] = useState('')
   let [msg, setMsg] = useState('')
   let [desig, setDesig] = useState('')
   let [order, setOrder] = useState(null)
   let [rating, setRating] = useState(null)
   let { id } = useParams()


   let saveData = (e) => {
      e.preventDefault()
      let data = new FormData(e.target);
      if (id) {
         axios.put(`${apiBaseurl}/testimonials/update/${id}`, data)
            .then((res) => {
               console.log(res.data);
               e.target.reset()
               toast.info("testimonials update successfully!");

               // 1-second delay before navigating
               setTimeout(() => {
                  navigate('/view-testimonals');
               }, 1000);
            })
      }
      else {
         axios.post(`${apiBaseurl}/testimonials/insert`, data)
            .then((res) => {
               let check = res.data.error == undefined ? true : false;
               if (check) {
                  if (res.data.status) {
                     console.log(res.data);
                     e.target.reset()
                     toast.success("view-testimonals added successfully!");

                     // 1-second delay before navigating
                     setTimeout(() => {
                        navigate('/view-testimonals');
                     }, 1000);
                  }
               }
               else {
                  toast.warning(res.data.msg, {
                     position: "top-center",
                     theme: "dark",
                     autoClose: 1500
                  })
               }
            })
      }
   }

   useEffect(() => {
      if (id) {
         axios.get(`${apiBaseurl}/testimonials/edit/${id}`)
            .then((res) => res.data)
            .then((finalres) => {
               console.log(finalres.testimonialsData)
               setTestName(finalres.testimonialsData.testimonialsName)
               setOrder(finalres.testimonialsData.testimonialsOrder)
               setRating(finalres.testimonialsData.testimonialsRating)
               setMsg(finalres.testimonialsData.testimonialsMessage)
               setDesig(finalres.testimonialsData.testimonialsDesignation)

               setImagePre(finalres.staticPath + finalres.testimonialsData.testimonialsImage)
            })
      }
      else {
         setTestName("")
         setDesig('')
         setMsg('')
         setRating(null)
         setOrder(null)

         setImagePre('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')
      }
   }, [id])
   return (
      <>
         <ToastContainer />
         <div className='flex gap-2 text-[14px] border-t-2 border-b-2 pl-[10px] w-[98%] mx-auto py-2'>
            <p>Home</p>
            <p>/</p>
            <p>Testimonials</p>
            <p>/</p>
            <p>{id ? "Update" : "Add"}</p>
         </div>
         <div className='my-[20px] p-[10px_10px] bg-white rounded-lg w-[95%] border'>
            <h1 className='p-[10px_10px] text-[20px] font-semibold bg-[#F1F5F9] rounded-lg '>{id ? 
        "Update testimonials":"Add testimonials"}</h1>
            <form className='grid grid-cols-[40%_58%] mt-[10px] gap-[20px]' onSubmit={saveData}>
               <div className='mb-[]'>
                  <div className='mb-[20px]'>
                     <p className='font-semibold block'>Catergory Image</p>
                     <label for="testimonialsImage">
                        <img src={imagePre} alt="" className='w-[350px] h-[250px]' />
                     </label>
                     <input type='file' className='hidden' id="testimonialsImage" name="testimonialsImage"
                        onChange={(e) => {
                           setImagePre(URL.createObjectURL(e.target.files[0]))
                        }} />
                  </div>
                  <button className="p-[8px_15px] bg-[#7E22CE] rounded-lg text-white mt-[30px]" >{id ? 
        "Update testimonials":"Add testimonials"}</button>
               </div>
               <div className=''>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Name</label>
                     <input type='text' name="testimonialsName" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Name' required 
                     value={testName} onChange={(e)=>setTestName(e.target.value)}/>
                  </div>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Designation</label>
                     <input type='text' name="testimonialsDesignation" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Designation' required 
                     value={desig} onChange={(e)=>setDesig(e.target.value)}/>
                  </div>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Rating</label>
                     <input type='number' name="testimonialsRating" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Rating' required 
                     value={rating} onChange={(e)=>setRating(e.target.value)}/>
                  </div>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Order</label>
                     <input type='number' name="testimonialsOrder" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Order' required 
                     value={order} onChange={(e)=>setOrder(e.target.value)}/>
                  </div>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Message</label>
                     <textarea className='w-[100%] resize-none min-h-[100px] border rounded-lg' name='testimonialsMessage'
                     value={msg} onChange={(e)=>setMsg(e.target.value)}></textarea>
                  </div>

               </div>

            </form>
         </div>

      </>
   )
}