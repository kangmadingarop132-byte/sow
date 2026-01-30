import { useState } from "react";
import axios from "axios";
import "./Signup.css";

function Signup() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setpassword] = useState("");
    const [dob, setDob] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();
  
        try {
            const response = await axios.post("http://localhost:8080/signup", {
                fullName,
                email,
                phone,
                password,
                dob
            });

            alert(response.data.message);

            setFullName("");
            setEmail("");
            setPhone("");
            setpassword("");
            setDob("");
        } catch (error){
            alert(error.response?.data?.message || "Sign Up failed!");
        }
      }

      return (
        <div className="signup-container">
            <h2> User Sign Up</h2>
            <form onSubmit={handleSignup}>
                <input type ="text" 
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}></input><br></br><br></br>

                <input type ="email" 
                placeholder="email@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}></input><br></br><br></br>

                <input type ="tel" 
                placeholder="Enter your Phone Number."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}></input><br></br><br></br>

                <input type ="password" 
                placeholder="enter your password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}></input><br></br><br></br>

                <input type ="date" 
                placeholder="Date of birth"
                value={dob}
                onChange={(e) => setDob(e.target.value)}></input><br></br><br></br>

                <button type="submit">Sign Up</button>
            </form>
        </div>
      )
    
}

export default Signup;

