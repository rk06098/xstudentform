import { useState } from "react"
import "./studentform.css"

export default function App() {
  const [formData, setFormData]= useState({
    name:"",
    username:"",
    college:"",
    email:"",
    password:"",
    address:""
  })
  const [errors, setErrors] = useState({});
  const handleChange=(e)=>{
    const {name, value}=e.target
    setFormData({...formData, [name]:value})
  }
   const handleRegister = (e) => {
    e.preventDefault();

    let newErrors = {};

    // Required fields
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.college) newErrors.college = "College is required";
    if (!formData.address) newErrors.address = "Address is required";

    // Username lowercase
    if (formData.username !== formData.username.toLowerCase()) {
      newErrors.username = "Username must be lowercase only";
    }

    // Email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    // Password length
    if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);

     if (Object.keys(newErrors).length === 0) {
      alert("Registration Successful!");
    }

  };
  return (
      <form onSubmit={handleRegister}>
         <h1>Student Registration Form</h1>
         <label>Name</label>
         <input type="text" placeholder="Enter name" name="name" onChange={handleChange}/>
         {errors.name && <span className="error">{errors.name}</span>}

         <label>Username</label>
         <input type="text" placeholder="Enter username" name="username" onChange={handleChange}/>
         {errors.username && <span className="error">{errors.username}</span>}

         <label>College</label>
         <input type="text" placeholder="Enter college" name="college" required onChange={handleChange}/>
         {errors.college && <span className="error">{errors.college}</span>}

         <label>Email</label>
         <input type="email" placeholder="Enter email" name="email" onChange={handleChange}/>
         {errors.email && <span className="error">{errors.email}</span>}

         <label>Password</label>
         <input type="text" placeholder="Enter password" name="password" onChange={handleChange}/>
          {errors.password && <span className="error">{errors.password}</span>}

         <label>Address</label>
         <input type="text" placeholder="Enter address" name="address" required onChange={handleChange}/>
         {errors.address && <span className="error">{errors.address}</span>}

         <button>Register</button>
      </form>
  )
  
}