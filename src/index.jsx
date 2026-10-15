import React from 'react';
import ReactDOM from 'react-dom/client';

import { BrowserRouter as Router, Routes, Route} from "react-router-dom";

import ListeLieux from './components/liste_lieux';
import 'bootstrap/dist/css/bootstrap.min.css';
import CheatMap from './components/CheatMap';
import Footer from './components/Navigation';
import Homepage from './components/homepage';
import About from './components/about';
import Plan from './components/Plan';


export const Routing = () => {
  return(
    <Router>
      
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/home" element={<Homepage />} />
          <Route path="/about/:id" element={<About />} />
          <Route path="/map" element={<Plan />} />
          <Route path="/liste_lieux" element={<ListeLieux />}  />
          <Route path="/liste_lieux/:param" key={Date.now()}  element={<ListeLieux />} />
          <Route path='/cheat' element={<CheatMap />} />
        </Routes>
      <Footer />
    </Router>
  )
}


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Routing />
  </React.StrictMode>
);