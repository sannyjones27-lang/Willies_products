import React from 'react'

const AboutUs = () => {
  return (
    <div className="container mt-5">

      <h1 className="mb-4 text-primary text-start">
        <b>About Us - Willies Oil Products</b>
      </h1>

      {/* FIRST SECTION: TEXT + IMAGE */}
      <div className="row align-items-stretch mb-5">

        {/* LEFT SIDE - TEXT */}
        <div className="col-md-6 d-flex align-items-center">
          <p className="text-start">
            Welcome to <strong>Willies Oil Products</strong>, your trusted source for high-quality, affordable oil products in Kenya. 
            We are dedicated to providing everyday consumers and businesses with a wide range of products that meet international quality standards.
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="col-md-6">
          <img
            src="/images/images (4).jpeg"
            alt="Oil Product"
            className="w-50 h-50 rounded shadow"
            style={{ objectFit: "cover", minHeight: "300px" }}
          />
        </div>

      </div>

      {/* MISSION */}
      <h3 className="mt-4 text-success text-start">Our Mission</h3>
      <p>
        Our mission is more than just selling oil — it’s about enhancing everyday life by providing a reliable, affordable, and high-quality product that people can trust. 
        At Willies Oil Products, we aim to:
      </p>

      <ol className='text-start'>
        <li>Ensure that every product meets international quality standards.</li>
        <li>Promote sustainability and environmental responsibility.</li>
        <li>Make premium oils accessible to everyone.</li>
        <li>Deliver excellent customer service.</li>
        <li>Continuously innovate to meet customer needs.</li>
      </ol>

      {/* VISION */}
      <h3 className="mt-4 text-success text-start">Our Vision</h3>
      <p>
        To become Kenya’s most trusted and recognized brand in the oil industry, known for product excellence, reliability, and outstanding customer service.
      </p>

      {/* WHAT WE OFFER */}
      <h3 className="mt-4 text-success text-start">What We Offer</h3>
      <ol className='text-start'>
        <li>Cooking oils for households and commercial kitchens.</li>
        <li>Industrial oils for machinery and equipment.</li>
        <li>Customized packaging for bulk orders.</li>
        <li>Easy online ordering with fast delivery across Nairobi and other regions.</li>
      </ol>

      {/* CONTACT */}
      <h3 className="mt-4 text-success text-start">Get in Touch</h3>
      <p className='text-start'>
        Nairobi, Kenya<br />
        📞 +254 700 000000<br />
        ✉️ williesoil@gmail.com
      </p>

    </div>
  )
}

export default AboutUs