import { useEffect, useState } from "react";
import axios from "axios";
import "./user.css";

function User(){
    const [User, setUser] = useState([]);

    const fetchUser = async () => {
        try{
            const response = await axios.get("http://localhost:8080/user");
            console.log("response is : ", response)
            setUser(response.data.data);
        } 
        catch(error){
            console.error("failed to fetch the user", error );
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    return(
        <div className="user-container">
            <h2>Registed Users</h2>
            <div className="cards-container">
                {User.map((user) => (
                    <div key={user._id} className="user-card">
                        <h3>{user.fullName}</h3>
                        <p><strong>Email:</strong>{user.email}</p>
                        <p><strong>Phone:</strong>{user.phone}</p>
                        <p><strong>Date of birth:</strong>{new Date(user.dob).toDateString()}</p>

                    </div>
                ))}
            </div>
        </div>
        );
    }

    export default User;