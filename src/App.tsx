import {BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from './NavBar'
import Home from './components/Home'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'
import BookRequest from './components/BookRequest'
import EventFeedback from './components/EventFeedback'
import './App.css'

function App() {

  return (
    <>
     <BrowserRouter>
     <NavBar/>
            <Routes>
                <Route path="/" element={<Home/>}>HOME</Route>
                <Route path="/about" element={<About/>}>ABOUT</Route>
                <Route path="/services" element={<Services/>}>SERVICES</Route>
                <Route path="/contact" element={<Contact/>}>CONTACT</Route>
                <Route path="/book-request" element={<BookRequest/>}>BOOK REQUEST</Route>
                <Route path="/event-feedback" element={<EventFeedback/>}>EVENT FEEDBACK</Route>
            </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
