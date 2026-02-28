
// ENTRYPOINT consist COMPONENETS

// **********  CHANGING CLASS BASED APP.JS COMPONENT INTO FUNCTION BASED COMPONENT     ***********

import './App.css';

import React, { useState } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import LoadingBar from "react-top-loading-bar";


import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";




const  AppFunc =() => {
  const pageSize = 16;

  // Hiding api key passing from .env.local to app.js and passed as props in news.js
  const apiKey = process.env.REACT_APP_NEWS_API   

 
  
  const [progess, setProgress] = useState(0);

    return (
      <div>
        <Router>
          {/* Top loading bar from npm */}
          <LoadingBar
            color="#f11946"
            progress={progress}
          
          />
          <Navbar />

          
          <Routes>
            {/* news meinkey dene se reatc samjh jaega ki usko re render karna hai varna refresh krna hoga  */}

            {/* <Route exact path="/">  <News setProgress={setProgress} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="general" /> </Route> */}
            <Route exact path="/" element={<News setProgress={setProgress} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="" />} />

            {/* <Route path="/business">  <News setProgress={setProgress} apiKey={apiKey} key="business" pageSize={pageSize} country="us" category="business" /> </Route> */}
            <Route path="/business" element={<News setProgress={setProgress} apiKey={apiKey} key="business" pageSize={pageSize} country="us" category="business" />} />


            {/* <Route exact path="/entertainment">  <News setProgress={setProgress} apiKey={apiKey} key="entertainment" pageSize={pageSize} country="us" category="entertainment" /> </Route> */}
            <Route exact path="/entertainment" element={<News setProgress={setProgress} apiKey={apiKey} key="entertainment" pageSize={pageSize} country="us" category="entertainment" />} />

            {/* <Route exact path="/general">  <News setProgress={setProgress} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="general" /> </Route> */}
            <Route exact path="/general" element={<News setProgress={setProgress} apiKey={apiKey} key="general" pageSize={pageSize} country="us" category="general" />} />

            {/* <Route exact path="/health">  <News setProgress={setProgress} apiKey={apiKey} key="health" pageSize={pageSize} country="us" category="health" /> </Route> */}
            <Route exact path="/health" element={<News setProgress={setProgress} apiKey={apiKey} key="health" pageSize={pageSize} country="us" category="health" />} />

            {/* <Route exact path="/science">  <News setProgress={setProgress} apiKey={apiKey} key="science" pageSize={pageSize} country="us" category="science" /> </Route> */}
            <Route exact path="/science" element={<News setProgress={setProgress} apiKey={apiKey} key="science" pageSize={pageSize} country="us" category="science" />} />

            {/* <Route exact path="/sports">  <News setProgress={setProgress} apiKey={apiKey} key="sports" pageSize={pageSize} country="us" category="sports" /> </Route> */}
            <Route exact path="/sports" element={<News setProgress={setProgress} apiKey={apiKey} key="sports" pageSize={pageSize} country="us" category="sports" />} />

            {/* <Route exact path="/technology">  <News setProgress={setProgress} apiKey={apiKey} key="technology" pageSize={pageSize} country="us" category="technology" /> </Route> */}
            <Route exact path="/technology" element={<News setProgress={setProgress} apiKey={apiKey} key="technology" pageSize={pageSize} country="us" category="technology" />} />
          </Routes>
        </Router>

      </div>
    )
  
}

export default AppFunc










