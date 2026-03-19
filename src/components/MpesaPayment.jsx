import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from 'axios'

const MpesaPayment = () => {
  // hooks
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  const [phone, setPhone] = useState("")

  // receiving the parsed data from getproducts
  const { product } = useLocation().state || {}

  const submit = async (e) => {
    e.preventDefault()
    setLoading("Please wait...")
    setSuccess("")
    setError("")

    try {
      const data = new FormData()
      data.append("phone", phone)
      data.append("amount", product.product_cost)

      const response = await axios.post(
        "https://williammachemo.alwaysdata.net/api/mpesa_payment",data)

      setSuccess(response.data.message)
      setLoading("")
      setPhone("")
    } catch (error) {
      setLoading("")
      setError(error.message)
    }
  }

  return (
  <div className='row justify-content-center'>
  <h1>Make payments - Lipa na Mpesa</h1>
  <p className='text-success'>{product?.product_name}</p>
  <p className='text-warning'>{product?.product_cost}</p>
  <p className='text-secondary'>{product?.product_description}</p>

 <div className='col-md-6 card shadow p-4'>
  <form onSubmit={submit}>
  <p className='text-warning'>{loading}</p>
  <p className='text-success'>{success}</p>
  <p className='text-danger'>{error}</p>

<input type="tel" placeholder='Enter phone number starting with 254' className='form-control' value={phone} onChange={(e) => setPhone(e.target.value)} />
 <br />
 <button className='btn btn-success text-white' type='submit'> Make payment </button>
</form>
 </div>
 </div>
  )
}

export default MpesaPayment