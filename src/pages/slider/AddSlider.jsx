import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaCloudDownloadAlt } from "react-icons/fa";
import { apiBaseurl } from '../../config';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export default function AddSlider() {
  let navigate = useNavigate()
  let [imagePre, setImagePre] = useState('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')
  let [sliderName, setSliderName] = useState('')

  let [sliderOrder, setSliderOrder] = useState(null)
  let { id } = useParams()

  let saveData = (e) => {
    e.preventDefault()
    let data = new FormData(e.target);
    if (id) {
      axios.put(`${apiBaseurl}/slider/update/${id}`, data)
        .then((res) => {
          console.log(res.data);
          e.target.reset()
          toast.info("slider update successfully!");

          // 1-second delay before navigating
          setTimeout(() => {
            navigate('/view-slider');
          }, 1000);
        })
    }
    else {
      axios.post(`${apiBaseurl}/slider/insert`, data)
        .then((res) => {
          let check = res.data.error == undefined ? true : false;
          if (check) {
            if (res.data.status) {
              console.log(res.data);
              e.target.reset()
              toast.success("view-slider added successfully!");

              // 1-second delay before navigating
              setTimeout(() => {
                navigate('/view-slider');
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
      axios.get(`${apiBaseurl}/slider/edit/${id}`)
        .then((res) => res.data)
        .then((finalres) => {
          console.log(finalres.sliderData)
          setSliderName(finalres.sliderData.sliderName)
          setSliderOrder(finalres.sliderData.sliderOrder)


          setImagePre(finalres.staticPath + finalres.sliderData
            .sliderImage)
        })
    }
    else {
      setSliderName("")
      setSliderOrder(null)

      setImagePre('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')
    }
  }, [id])
  return (
    <>
      <ToastContainer />
      <div className='flex gap-2 text-[14px] border-t-2 border-b-2 pl-[10px] w-[98%] mx-auto py-2'>
        <p>Home</p>
        <p>/</p>
        <p>Slider</p>
        <p>/</p>
        <p>{id ? "Update" : "Add"}</p>
      </div>
      <div className='my-[20px] p-[10px_10px] bg-white rounded-lg w-[100%] border'>
        <h1 className='p-[10px_10px] text-[20px] font-semibold bg-[#F1F5F9] rounded-lg '>{id ?
          "Update slider" : "Add slider"}</h1>
        <form className='grid grid-cols-[40%_58%] mt-[10px] gap-[20px]' onSubmit={saveData}>
          <div className=''>
            <div className=''>
              <p className='font-semibold block'>Slider Image</p>
              <label for="sliderImage">

                <img src={imagePre} alt="" className='w-[350px] h-[250px]' />
              </label>
              <input type='file' className='hidden' id="sliderImage" name="sliderImage"
                onChange={(e) => {
                  setImagePre(URL.createObjectURL(e.target.files[0]))
                }} />
            </div>
            <button className="p-[8px_15px] bg-[#7E22CE] rounded-lg text-white my-[20px]" >{id ?
              "Update slider" : "Add slider"}</button>
          </div>
          <div className=''>
            <div className='mb-[20px]'>
              <label className='font-semibold'>slider Name</label>
              <input type='text' name="sliderName" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Category Name' required 
              value={sliderName} onChange={(e)=>setSliderName(e.target.value)}/>
            </div>
            <div className='mb-[20px]'>
              <label className='font-semibold'>Order</label>
              <input type='text' name="sliderOrder" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Order' required 
              value={sliderOrder} onChange={(e)=>setSliderOrder(e.target.value)}/>
            </div>

          </div>

        </form>
      </div>

    </>
  )
}