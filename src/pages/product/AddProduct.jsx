import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaCloudDownloadAlt } from "react-icons/fa";
import { apiBaseurl } from '../../config';
import { useNavigate, useParams } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';

export default function AddProduct() {
    let navigate = useNavigate()
    let [getParentCat, setGetParentCat] = useState([])
     let [getColor, setGetColor] = useState([])
      let [getMaterial, setGetMaterial] = useState([])
    let [getSubCat, setSubCat] = useState([])
    let [getSubSubCat, setSubSubCat] = useState([])
     let [imagePre,setImagePre]=useState('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8DP-y_amEtUXtq1mh5eQGQzfDYk_CyJu-w&s')

    let parentCategory = (e) => {
        axios.get(`${apiBaseurl}/product/parent-category`)
            .then((res) => res.data)
            .then((fianlres) => {
                // console.log(fianlres.categoryData)
                setGetParentCat(fianlres.categoryData)
            })

    }
    let subCategory = (pid) => {
        // console.log(pid)
        axios.get(`${apiBaseurl}/product/sub-category/${pid}`)
            .then((res) => res.data)
            .then((fianlres) => {
                // setSubCat(fianlres.categoryData)
                // console.log(fianlres.categoryData)

                setSubCat(fianlres.categoryData)
            })

    }
     let subSubCategory = (pid) => {
        console.log(pid)
        axios.get(`${apiBaseurl}/product/sub-subcategory/${pid}`)
            .then((res) => res.data)
            .then((fianlres) => {
                
                // console.log(fianlres.subSubData,"he")

            setSubSubCat(fianlres.subSubData)
            })

    }
     let materialcat = (e) => {
        axios.get(`${apiBaseurl}/product/material`)
            .then((res) => res.data)
            .then((fianlres) => {
               
                setGetMaterial(fianlres.matData)
            })

    }
      let colorCat = (e) => {
        axios.get(`${apiBaseurl}/product/color`)
            .then((res) => res.data)
            .then((fianlres) => {
                
                setGetColor(fianlres.colorData)
            })

    }
    useEffect(() => {
        parentCategory()
        materialcat()
        colorCat()

    }, [])

    let saveData = (e) => {
        e.preventDefault()
        let data = new FormData(e.target);
        axios.post(`${apiBaseurl}/product/insert`, data)
            .then((res) => {
                console.log(res.data);
                e.target.reset()
                toast.success("view-product added successfully!");

                // 1-second delay before navigating
                setTimeout(() => {
                    navigate('/view-product');
                }, 1000);
            })
    }

     // update work
  const [updateIdState, setUpdateIdState] = useState(false)
  let updateId = useParams().id
  useEffect(() => {
    if (updateId == undefined) {
      setUpdateIdState(false)
    }
    else {
      setUpdateIdState(true)
    }
  }, [updateId])
    return (
        <>
            <ToastContainer />
            <div className='flex gap-2 text-[14px] border-t-2 border-b-2 pl-[10px] w-[98%] mx-auto py-2'>
                <p>Home</p>
                <p>/</p>
                <p>Product</p>
                <p>/</p>
                <p>Product Details</p>
            </div>
            <div className='w-full p-[40px_15px] bg-white'>
                <form className='' onSubmit={saveData}>
                    <div className='grid grid-cols-[35%_auto] gap-[15px]'>
                        <div className=''>
                            <div className='mb-[20px]'>
                                <p className='font-semibold block'>Product Image</p>
                                <label for="productImage">
                                    {/* <div className='cursor-pointer w-[350px] h-[250px] shadow-[0px_0px_5px_1px_gray] flex flex-col items-center justify-center mt-[10px]'>
                                        <FaCloudDownloadAlt className='text-gray-400 text-[50px]' />
                                        <span className='text-center'>Drag and Drop</span>
                                    </div> */}
                                    <img src={imagePre} alt="" className='w-[350px] h-[250px]' />
                                </label>
                                <input type='file' className='hidden' id="productImage" name="productImage" />
                            </div>
                            <div className='mb-[20px]'>
                                <p className='font-semibold block'>Back Image</p>
                                <label for="productBackImage">
                                    {/* <div className='cursor-pointer w-[350px] h-[250px] shadow-[0px_0px_5px_1px_gray] flex flex-col items-center justify-center mt-[10px]'>
                                        <FaCloudDownloadAlt className='text-gray-400 text-[50px]' />
                                        <span className='text-center'>Drag and Drop</span>
                                    </div> */}
                                    <img src={imagePre} alt="" className='w-[350px] h-[250px]' />
                                </label>
                                <input type='file' className='hidden' id="productBackImage" name="productBackImage" />
                            </div>
                            <div className='mb-[20px]'>
                                <p className='font-semibold block'>Gallery Image</p>
                                <label for="galleryImage">
                                    {/* <div className='cursor-pointer w-[350px] h-[250px] shadow-[0px_0px_5px_1px_gray] flex flex-col items-center justify-center mt-[10px]'>
                                        <FaCloudDownloadAlt className='text-gray-400 text-[50px]' />
                                        <span className='text-center'>Drag and Drop</span>
                                    </div> */}
                                    <img src={imagePre} alt="" className='w-[350px] h-[250px]' />
                                </label>
                                <input type='file' className='hidden' id="galleryImage" name="galleryImage" multiple/>
                            </div>
                        </div>
                        <div className=''>
                            <div className='grid grid-cols-2 gap-[10px]'>
                                <div className=''>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Product Name</label>
                                        <input type='text' name='productName' className='w-[100%] border p-[5px_10px] rounded-lg mt-[5px]' placeholder='Product Name' />
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Select Sub Category</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productCategory'
                                        onChange={(e)=> subSubCategory(e.target.value)}>
                                            <option>Select Category</option>
                                            {getSubCat.length >= 1 ?

                                                getSubCat.map((v) => {
                                                    return (
                                                        <option value={v._id} > {v.subCategoryName} </option>
                                                    )
                                                })
                                                :
                                                ""
                                            }
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Material Type</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' 
                                        name='productMaterial[]' multiple>
                                            <option>Nothing Seleted</option>
                                           {getMaterial.length >= 1 ?

                                                getMaterial.map((v) => {
                                                    return (
                                                        <option value={v._id} > {v.materialName} </option>
                                                    )
                                                })
                                                :
                                                ""
                                            }
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Select Product Type</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productType'>
                                            <option>Nothing Selected</option>
                                            <option value='1'>Featured</option>
                                            <option value="2">New Arrivals</option>
                                            <option value="3">On Sale</option>
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Is top Rated</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productTopRated'>
                                            <option>Nothing Selected</option>
                                            <option value="1">Yes</option>
                                            <option value="0">No</option>
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Actual Price</label>
                                        <input type='text' name='productPrice' className='w-[100%] border p-[5px_10px] rounded-lg mt-[5px]' placeholder='Actual Prie' />
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Total in Stocks</label>
                                        <input type='text' name='productStock' className='w-[100%] border p-[5px_10px] rounded-lg mt-[5px]' placeholder='Total in Stock' />
                                    </div>
                                </div>
                                <div className=''>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Select Parent Category</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productParentCategory'
                                            onChange={(e) => subCategory(e.target.value)}>
                                            <option>Nothing Selected</option>
                                            {getParentCat.length >= 1 ?

                                                getParentCat.map((v) => {
                                                    return (
                                                        <option value={v._id} > {v.categoryName} </option>
                                                    )
                                                })
                                                :
                                                ""
                                            }
                                        
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Select Sub Sub Category</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productSubSubCategory'>
                                            <option>Nothing Selected</option>
                                          {getSubSubCat.length >= 1 ?

                                                getSubSubCat.map((v) => {
                                                    return (
                                                        <option value={v._id} > {v.subsubCategoryName} </option>
                                                    )
                                                })
                                                :
                                                ""
                                            }
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Select Color</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border'
                                         name='productColor[]' multiple>
                                            <option>Nothing Selected</option>
                                            {getColor.length >= 1 ?

                                                getColor.map((v) => {
                                                    return (
                                                        <option value={v._id} > {v.colorName} </option>
                                                    )
                                                })
                                                :
                                                ""
                                            }
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Is Best Selling</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productSelling'>
                                            <option>Nothing Selected</option>
                                            <option value="1">Yes</option>
                                            <option value="0">No</option>
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Is Up Sell</label>
                                        <select className='w-[100%] p-[5px_10px] rounded-lg mt-[5px] border' name='productUpSell'>
                                            <option>Nothing Selected</option>
                                            <option value="1">Yes</option>
                                            <option value="0">No</option>
                                        </select>
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Sales Price</label>
                                        <input type='text' name='productSalesPrice' className='w-[100%] border p-[5px_10px] rounded-lg mt-[5px]' placeholder='Sales Prie' />
                                    </div>
                                    <div className='mb-[20px]'>
                                        <label className='font-semibold'>Order</label>
                                        <input type='text' name='productOrder' className='w-[100%] border p-[5px_10px] rounded-lg mt-[5px]' placeholder='Order' />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='w-full mt-[80px]'>
                        <label className='font-semibold'>Description</label>
                        <textarea className='w-[100%] resize-none mt-[10px] border h-[200px] ps-[10px   ]' placeholder='Enter Description' name='productDesccription'></textarea>
                    </div>
                    <button className='p-[8px_15px] text-white bg-purple-500 mt-[20px] rounded-lg'>{updateIdState ? "Update product" : "Add product"}</button>
                </form>

            </div>
        </>
    )
}