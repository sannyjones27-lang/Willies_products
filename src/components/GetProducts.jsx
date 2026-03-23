import axios from 'axios'
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const GetProducts = ({ search }) => {
  const [products, setProducts] = useState([])
  const [loading, SetLoading] = useState("")
  const [error, SetError] = useState("")
  const [visibleSections, setVisibleSections] = useState(4) // initially show 4 sections
  const [dropdownOpen, setDropdownOpen] = useState(false) // manage dropdown open/close
  const navigate = useNavigate()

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

  // Filter products based on search
  const filteredProducts = products.filter((product) =>
    product.product_name.toLowerCase().includes(search.toLowerCase())
  )

  const productsPerSection = 4
  const totalSections = Math.ceil(filteredProducts.length / productsPerSection)
  const visibleCount = visibleSections * productsPerSection
  const visibleProducts = filteredProducts.slice(0, visibleCount)

  // Show more sections
  const handleShowMore = (sectionsToAdd) => {
    setVisibleSections(prev => Math.min(prev + sectionsToAdd, totalSections))
    setDropdownOpen(false) // close dropdown after click
  }

  // Group products into sections of 4
  const groupedProducts = []
  for (let i = 0; i < visibleProducts.length; i += productsPerSection) {
    groupedProducts.push(visibleProducts.slice(i, i + productsPerSection))
  }

  return (
    <div className='container mt-4'>
      <h1 className="mb-4">Get your favourite products here</h1>
      <p className='text-warning'>{loading}</p>
      <p className='text-danger'>{error}</p>

      {groupedProducts.map((section, sectionIndex) => (
        <div className='row mb-4' key={sectionIndex}>
          {section.map((product, index) => (
            <div className='col-md-3 mb-4' key={index}>
              <div className='card shadow p-3'>
                <img
                  src={img_url + product.product_photo}
                  alt={product.product_name}
                  className='product_img'
                />
                <div className='card-body'>
                  <h3 className='text-success'>{product.product_name}</h3>
                  <p className='text-dark'>{product.product_description}</p>
                  <b className='text-dark'>Ksh {product.product_cost}</b>

                  <button
                    className='btn btn-success w-100 mt-2'
                    onClick={() => navigate("/mpesa", { state: { product } })}
                  >
                    Purchase now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}

      {/* React-based Show More Dropdown */}
      {visibleSections < totalSections && (
        <div className="d-flex justify-content-center mb-5">
          <div className="position-relative">
            <button
              className="btn btn-warning btn-lg px-5 py-3 shadow-lg"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              Show More Products
            </button>
            {dropdownOpen && (
              <div className="position-absolute mt-2 bg-white border rounded shadow-lg w-100 text-center">
                <button
                  className="dropdown-item"
                  onClick={() => handleShowMore(1)}
                >
                  Show 1 more section
                </button>
                <button
                  className="dropdown-item"
                  onClick={() => handleShowMore(2)}
                >
                  Show 2 more sections
                </button>
                <button
                  className="dropdown-item"
                  onClick={() => handleShowMore(totalSections)}
                >
                  Show all remaining sections
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {filteredProducts.length === 0 && <p className="text-center">No products found.</p>}
    </div>
  )
}

export default GetProducts