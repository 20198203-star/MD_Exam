import { Link } from "react-router-dom";
import './App.css'
function NavBar() {

    return (
      <nav> 
        <Link to="/">HOME</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/services">SERVICES</Link>
        <Link to="/contact">CONTACT</Link>
        <Link to="/book-request">BOOK REQUEST</Link>
        <Link to="/event-feedback">EVENT FEEDBACK</Link>
      </nav>
    )
  }
  
  export default NavBar