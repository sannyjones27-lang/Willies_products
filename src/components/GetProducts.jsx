import axios from 'axios'
import React, { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'


const GetProducts = () => {

  const[products,setProducts]=useState([])
  const[loading,SetLoading]=useState("")
  const[error,SetError]=useState("")
  const navigate=useNavigate()
// A VARIABLE TO STORE OUR IMAGES
const img_url="https://williammachemo.alwaysdata.net/static/images/"
  const GetProducts=async()=>{
    SetLoading("Loading products.......")

    try{
      const response=await axios.get("https://williammachemo.alwaysdata.net/api/getproductdetails")
      
      setProducts(response.data)
      console.log("response ise",response)
      SetLoading("")
    }
catch(error){
  SetLoading("")
  SetError(error.message)
}
  }
// Loading products when the page loads
useEffect(()=>{
  GetProducts()
},[])


  return (
   
    <div className='row'>
      <h1>Get your favourite products here</h1>

    <p className='text-warning'>{loading}</p>
    <p className='text-danger'>{error}</p>


    {products.map((product)=>(

     <div className='col-md-3 justify-content-center'>

    <div className='card shadow p-3'>

      <img src= {img_url+ product.product_photo } alt="product.product_name" className='product_img' />

    <div className='card-body'>

      <h3 className='text-success'>{product.product_name}</h3>
      <p className='text-dark'>{product.product_description}</p>
      <b className='text-dark'> Ksh{product.product_cost}</b>
    
      <input id="
      " type='submit' value={"Purchase now"} className='btn btn-success form-control w-100 text-white' onClick={()=>navigate("/mpesa",{state:{product}})} />

    </div>


    </div>

    </div>
    ))}
    </div>
    
  
  )
}

export default GetProducts