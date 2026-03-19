import React, { useState } from 'react'
import axios from 'axios'

const AddProducts = () => {

  // hooks
  const [product_name, SetProductname] = useState("")
  const [product_description, setProductdescription] = useState("")
  const [product_cost, setProductcost] = useState("")
  const [product_photo, setPhoto] = useState("")

  const [loading, SetLoading] = useState("")
  const [success, SetSuccess] = useState("")
  const [error, SetError] = useState("")

  // submit function
  const submit = async (e) => {
    e.preventDefault()
     SetLoading("Please wait...")

  try {

  
      const data = new FormData()
      data.append("product_name", product_name)
      data.append("product_description", product_description)
      data.append("product_cost", product_cost)
      data.append("product_photo", product_photo)

const response = await axios.post("https://williammachemo.alwaysdata.net/api/addproducts",data)

      SetLoading("")
      SetSuccess(response.data.message)

      // reset form
      SetProductname("")
      setProductdescription("")
      setProductcost("")
      setPhoto("")

    } catch (error) {

      SetLoading("")
      SetError(error.message)

    }
  }

  return (

<section className='row justify-content-center'>

<div className='card shadow col-md-6 p-4'>
        <h1>Upload Products</h1>

<p className='text-warning'> {loading}</p>
<p className='text-success'> {success}</p>
<p className='text-danger'> {error}</p>

<form onSubmit={submit}>

<input type="text"placeholder='Enter product name'className='form-control'required value={product_name}onChange={(e) => SetProductname(e.target.value)}
 />
 <br />

 <input type="text"placeholder='Describe your product'className='form-control'required value={product_description} onChange={(e) => setProductdescription(e.target.value)}
/>

 <br />

<input type="text"placeholder='Enter product cost' className='form-control' required value={product_cost} onChange={(e) => setProductcost(e.target.value)}
 />

<br />

<input type="file"className='form-control' accept="image/*" required onChange={(e) => setPhoto(e.target.files[0])} />

<br />

<input type="submit"value='Add Product'className='btn bg-success text-white w-100'/>

</form>
</div>

    </section>
  )
}

export default AddProducts