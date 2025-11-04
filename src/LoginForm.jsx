import { useState } from "react"
import "./loginform.css"
import { AuthContext } from "./AuthContext";
import { useContext } from "react";

const Login = () => {
    const [fname, setFname] = useState("");
    const [lname, setLname] = useState("");
    const {checkUser} = useContext(AuthContext);


    function handleSubmit (e) {
        e.preventDefault();
        const name = fname.trim()
        if(!name) return;
        checkUser(name);
    }

    return(
        <form onSubmit={handleSubmit}>
            <div>
                <label> First Name
                    <input placeholder="Your Name" value ={fname} onChange={e => setFname(e.target.value)}></input>
                </label>
                <label> Last Name
                    <input placeholder="Your Surname" value={lname} onChange={e => setLname(e.target.value)}></input>
                </label>
                <div>
                    <button type="submit">Log-in</button>
                </div>
                
            </div>
        </form>
    )
}

export default Login