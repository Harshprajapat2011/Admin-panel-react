import React, { useEffect, useState } from 'react';
import { FaCloudDownloadAlt } from "react-icons/fa";
import { apiBaseurl } from '../../config';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export default function SubAddCategory() {
   let navigate = useNavigate()
   let[getParentCat,setGetParentCat]=useState([])
   let [imagePre,setImagePre]=useState('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')
     let [catName,setCatName]=useState('')
     let [catprName,setCatprName]=useState('')
     let [catOrder,setCatOrder]=useState(null)
   
   let {id}=useParams()

   let parnetCategoryData=(e)=>{
      axios.get(`${apiBaseurl}/subCategory/parent-category`)
      .then((res)=>res.data)
      .then((finalres)=>{
         // console.log(finalres.categoryData)
         setGetParentCat(finalres.categoryData)
      })
   }

   useEffect(()=>{
      parnetCategoryData()
   },[])

   let saveData = (e) => {
      e.preventDefault()
      let data = new FormData(e.target);
     
       if(id){
      axios.put(`${apiBaseurl}/subCategory/update/${id}`,data)
      .then((res) => {
        console.log(res.data);
        e.target.reset()
        toast.info("subCategory update successfully!");

        // 1-second delay before navigating
       setTimeout(() => {
               navigate('/sub-view-category');
            }, 1000);
      })
    }
     else{   
       axios.post(`${apiBaseurl}/subCategory/insert`, data)
      .then((res) => {
         let check=res.data.error==undefined?true:false;
        if(check){
             if(res.data.status){
            console.log(res.data);
            e.target.reset()
            toast.success("subCategory added successfully!");

            // 1-second delay before navigating
            setTimeout(() => {
               navigate('/sub-view-category');
            }, 1000);
         }}
         else{
                   toast.warning(res.data.msg,{
                     position:"top-center",
                     theme:"dark",
                     autoClose:1500
                   })
                 }
         })
      }

   }

   useEffect(()=>{
    if(id){
      axios.get(`${apiBaseurl}/subCategory/edit/${id}`)
      .then((res) =>res.data)
      .then((finalres)=>{
        console.log(finalres.subCategoryData)
        setCatName(finalres.subCategoryData.subCategoryName)
        setCatOrder(finalres.subCategoryData.subCategoryOrder)
        setImagePre(finalres.staticPath+finalres.subCategoryData.subCategoryImage)
        setCatprName(finalres.subCategoryData.subCategoryParent)
      })
    }
    else{
      setCatName("")
      setCatOrder(null)
      setCatprName('')
      setImagePre('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')
    }
  },[id])
   return (
      <>
         <ToastContainer />
         <div className='flex gap-2 text-[14px] border-t-2 border-b-2 pl-[10px] w-[98%] mx-auto py-2'>
            <p>Home</p>
            <p>/</p>
            <p>Sub Category</p>
            <p>/</p>
            <p>{id ? "Update ":"Add "}</p>
         </div>
         <div className='my-[20px] p-[10px_10px] bg-white rounded-lg w-[100%] border'>
            <h1 className='p-[10px_10px] text-[20px] font-semibold bg-[#F1F5F9] rounded-lg '>{id ? "Update Category":"Add Category"}</h1>
            <form className='grid grid-cols-[40%_58%] mt-[10px] gap-[20px]' onSubmit={saveData}>
               <div className=''>
                  <div className=''>
                     <p className='font-semibold block'>Catergory Image</p>
                     <label for="subCategoryUpload">
                        {/* <div className='cursor-pointer w-[350px] h-[250px] shadow-[0px_0px_5px_1px_gray] flex flex-col items-center justify-center mt-[10px]'>
                           <FaCloudDownloadAlt className='text-gray-400 text-[50px]' />
                           <span className='text-center'>Drag and Drop</span>
                        </div> */}
                        <img src={imagePre} alt="" className='w-[350px] h-[250px]' />
                     </label>
                     <input type='file' className='hidden' id="subCategoryUpload" name="subCategoryImage" 
                     onChange={(e)=>{
                setImagePre(URL.createObjectURL(e.target.files[0]))
              }}/>
                  </div>
                  <button className="p-[8px_15px] bg-[#7E22CE] rounded-lg text-white my-[20px]" type='submit' >{id ? "Update subCategory":"Add subCategory"}</button>
               </div>
               <div className=''>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Parent Category Name</label>
                     <select className='w-[100%] p-[8px_10px] text-black border rounded-lg' name='subCategoryParent'>
                        <option
                        value={catprName} onChange={(e)=>setCatprName(e.target.value)}>Select Category</option>
                        {getParentCat.length>=1 ?

                        getParentCat.map((v)=>{
                           return(
                              <option value={v._id} > {v.categoryName} </option>
                           )
                        })
                     :
                     ""   
                     }
                        
                     </select>
                  </div>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Category Name</label>
                     <input type='text' name="subCategoryName" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Category Name' required 
                     value={catName} onChange={(e)=>setCatName(e.target.value)}/>
                  </div>
                  <div className='mb-[20px]'>
                     <label className='font-semibold'>Category Order</label>
                     <input type='text' name="subCategoryOrder" className='w-[100%] border rounded-lg mt-[8px] p-[8px_10px]' placeholder='Order' required 
                     value={catOrder} onChange={(e)=>setCatOrder(e.target.value)}/>
                  </div>

               </div>

            </form>
         </div>
      </>
   )
}