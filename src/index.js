import React from 'react';
import ReactDOM from 'react-dom';

import { BrowserRouter as Router, Routes, Route} from "react-router-dom";

import ListeLieux from './components/liste_lieux';
import 'bootstrap/dist/css/bootstrap.min.css';
import CheatMap from './components/CheatMap';
import Footer from './components/Navigation';
import Homepage from './components/homepage';
import About from './components/about';
import Plan from './components/Plan';


const Routing = () => {
  return(
    <Router>
      
        <Routes>
          <Route exact path="/" element={<Homepage />} />
          <Route exact path="/home" element={<Homepage />} />
          <Route exact path="/about/:id" element={<About />} />
          <Route exact path="/map" element={<Plan />} />
          <Route exact path="/liste_lieux" element={<ListeLieux />}  />
          <Route exact path="/liste_lieux/:param" key={Date.now()}  element={<ListeLieux />} />
          <Route exact path='/cheat' element={<CheatMap />} />
        </Routes>
      <Footer />
    </Router>
  )
}


ReactDOM.render(
  <React.StrictMode>
    <Routing />
  </React.StrictMode>,
  document.getElementById('root')
);