import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const GetProducts = () => {

  const [products, setProducts] = useState([])
  const [loading, SetLoading] = useState("")
  const [error, SetError] = useState("")
  const [search, setSearch] = useState("")
  const navigate = useNavigate()

  // filter products
  const filteredProducts = products.filter((product) =>
    product.product_name.toLowerCase().includes(search.toLowerCase())
  )

  // image URL
  const img_url = "https://williammachemo.alwaysdata.net/static/images/"

  const fetchProducts = async () => {
    SetLoading("Loading products.......")

    try {
      const response = await axios.get("https://williammachemo.alwaysdata.net/api/getproductdetails")
      setProducts(response.data)
      SetLoading("")
    } catch (error) {
      SetLoading("")
      SetError(error.message)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div className='row'>
      <h1>Get your favourite products here</h1>


<div className="search-box mb-3">
<input type="text" placeholder="Search products..." value={search}
onChange={(e) => setSearch(e.target.value)}className="form-control" />
 </div>

<p className='text-warning'>{loading}</p>
 <p className='text-danger'>{error}</p>

 {/*filtered products*/}
{filteredProducts.map((product, index) => (
<div className='col-md-3 mb-4' key={index}><div className='card shadow p-3'>

<img src={img_url + product.product_photo} alt={product.product_name}
 className='product_img' />

<div className='card-body'>
 <h3 className='text-success'>{product.product_name}</h3>
<p className='text-dark'>{product.product_description}</p>
<b className='text-dark'>Ksh {product.product_cost}</b>

<button  className='btn btn-success w-100 mt-2'
 onClick={() => navigate("/mpesa", { state: { product } })} >Purchase now
</button>
 </div>

  </div>
  </div>
   ))}
    </div>
  )
}

export default GetProducts