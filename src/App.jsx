import Navbar from "./layout/Navbar";
import Hero from "./sections/Hero";
import  About  from "./sections/About";

import  Projects  from "./sections/Projects";
import Experience from "./sections/Experience";
import Testimonials from "./sections/Testimonials";
import Contact from "./sections/Contact";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import  Home  from "./sections/Home";

const App = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
  <BrowserRouter>
      <Navbar />
<Routes>
<Route path="/" element={<Home/> }/>
   <Route path="/about" element={<About /> }/>
       <Route path="/experience" element={<Experience /> }/>
           <Route path="/projects" element={<Projects /> }/>  
    <Route path="/testimonials" element={<Testimonials /> }/>      
         <Route path="/contact" element={<Contact/> }/> 
        </Routes>
     </BrowserRouter>
    </div>
  );
};

export default App;