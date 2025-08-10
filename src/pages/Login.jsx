
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiBaseurl } from '../config';
import { loginContext } from '../MainContaxt';

export default function Login() {
     let {user,setUser}=useContext(loginContext)
    let [error,setError]=useState('')
     let navigate = useNavigate()

    let handleSubmit=(e)=>{
        e.preventDefault()
        let userName = e.target.user.value;
        let  passWord=e.target.password.value;
        let obj={
          userName,passWord
        }
        axios.post(`${apiBaseurl}/auth/login`,obj)
        .then((res)=>res.data)
        .then((finalRes)=>{
          console.log(finalRes)
          if(finalRes.status){
            setUser(finalRes.data); 
             navigate('/dashboard');

          }
          else{
            setError(finalRes.message)
            setTimeout(()=>{
              setError('')
            },2000)
          }
        })

    }
    useEffect(()=>{
      if(user){
         navigate('/dashboard');
      }
      
    },[user])
  return (
      <>
        <div className='w-full h-[100vh] pt-[100px] bg-gradient-to-br from-purple-500 to-orange-500'>
              <div className='max-w-[500px] mx-auto shadow-[0px_0px_10px_1px_black] py-[20px] rounded-[10px] bg-white hover:scale-[1.03] duration-[0.5s]'>
                <div className='flex justify-center'>
                     <img src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" />
                </div>
                 <form className='p-2' onSubmit={handleSubmit}>
                 
                     <h1 className='font-semibold text-[25px]'>Sign in Account</h1>
                     <label className='mb-[10px] inline-block mt-[10px]'>User</label>
                     <input type='text' className='w-[100%] p-[5px_5px] border rounded-lg' placeholder='Enter Email Address' name='user' required id='user'
                     />
                     <label className='mb-[10px] inline-block mt-[10px]'>Password</label>
                     <input type='text' className='w-[100%] p-[5px_5px] border rounded-lg' name='password' required id='password'
                     />
                      {error!='' && <div className='text-center text-red-500 mt-[20px]'>{error}</div>}
                     {/* <div className='text-center text-red-500 mt-[20px]'>Please Enter User Name and Password</div>: */}
                     <button type='submit' className='w-[100%] bg-blue-600 mt-[20px] p-[10px_0px] rounded-lg text-white'>Submit</button>
                 </form>
              </div>
        </div>
      </>
  )
}