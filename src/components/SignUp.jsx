import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
const SignUp = () => {
  // initialize the hook
  const[username,SetUsername]=useState("")
  const[email,SetEmail]=useState("")
  const[phone,SetPhone]=useState("")
  const[password,SetPassword]=useState("")



  // initialize other hooks

  const[loading,SetLoading]=useState("")
  const[success,SetSuccess]=useState("")
  const[error,SetError]=useState("")
     // function to send out data to the server

      const submit=async(e)=>{
        e.preventDefault()
        SetLoading("Please wait....")

        try {
          const data=new FormData()
          data.append("username",username)
          data.append("email",email)
          data.append("phone",phone)
          data.append("password",password)

          // calling the api

          const response= await axios.post("http://williammachemo.alwaysdata.net/api/signup",data)
          SetLoading("")
          SetSuccess(response.data.message)
          // reset your form

          SetUsername("")
          SetEmail("")
          SetPhone("")
          SetPassword("")



        } catch (error) {
          SetLoading("")
          SetSuccess(error.message)
          
        }
        


    }
    // return
  return (

 

    <section  className='row justify-content-center'>

<div className='card shadow col-md-6'>
    <h1>Sign up</h1>
    <form action="" onSubmit={submit}>
      {username}

      <p className='text-warning'>{loading}</p>
      <p className='text-success'>{success}</p>
      <p className='text-danger'>{error}</p>


<input type="text"placeholder='Enter your username'className='form-control'required value={username} onChange={(e)=>SetUsername(e.target.value)}/>
<br />
{email}
<input type="email"placeholder='Enter your email'className='form-control'required value={email} onChange={(e)=>SetEmail(e.target.value)}/>
<br />
{phone}
<input type="tel"placeholder='Enter your phone number'className='form-control'required value={phone} onChange={(e)=>SetPhone(e.target.value)}/>
<br />
{password}
<input type="password"placeholder='Enter your password'className='form-control'required value={password} onChange={(e)=>SetPassword(e.target.value)}/>
<br />
<input type="submit"value='SignUp' placeholder='Signup'className='btn bg-success text-white w-100' />

<p>Already have an account? <Link to='/SignIn'>Sign in</Link></p>

</form>
    </div>  
    </section>
      
  )
}

export default SignUp