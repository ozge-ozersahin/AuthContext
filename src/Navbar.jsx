import "./navbar.css"
import { useContext } from "react"
import { AuthContext } from "./AuthContext"

const Navbar = () => {
    const {username} = useContext(AuthContext)

    return(
        <nav className="navbar">
            Home
            About
            User
            <p>{username ? `Hello ${username}`: ""}</p>
        </nav>
    )
}

export default Navbar