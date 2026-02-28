
// ENTRYPOINT consist COMPONENETS

import './App.css';

import React, { Component } from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import LoadingBar from "react-top-loading-bar";


import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";




export default class App extends Component {
  pageSize = 16;

  // Hiding api key passing from .env.local to app.js and passed as props in news.js
  apiKey = process.env.REACT_APP_NEWS_API   

  state = {
    progress:0

  }
  setProgress = (progress) =>{
    this.setState({progress: progress})
  }
  render() {
    return (
      <div>
        <Router>
          {/* Top loading bar from npm */}
          <LoadingBar
            color="#f11946"
            progress={this.state.progress}
          
          />
          <Navbar />

          
          <Routes>
            {/* news meinkey dene se reatc samjh jaega ki usko re render karna hai varna refresh krna hoga  */}

            {/* <Route exact path="/">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="general" pageSize={this.pageSize} country="us" category="general" /> </Route> */}
            <Route exact path="/" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="general" pageSize={this.pageSize} country="us" category="" />} />

            {/* <Route path="/business">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="business" pageSize={this.pageSize} country="us" category="business" /> </Route> */}
            <Route path="/business" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="business" pageSize={this.pageSize} country="us" category="business" />} />


            {/* <Route exact path="/entertainment">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="entertainment" pageSize={this.pageSize} country="us" category="entertainment" /> </Route> */}
            <Route exact path="/entertainment" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="entertainment" pageSize={this.pageSize} country="us" category="entertainment" />} />

            {/* <Route exact path="/general">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="general" pageSize={this.pageSize} country="us" category="general" /> </Route> */}
            <Route exact path="/general" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="general" pageSize={this.pageSize} country="us" category="general" />} />

            {/* <Route exact path="/health">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="health" pageSize={this.pageSize} country="us" category="health" /> </Route> */}
            <Route exact path="/health" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="health" pageSize={this.pageSize} country="us" category="health" />} />

            {/* <Route exact path="/science">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="science" pageSize={this.pageSize} country="us" category="science" /> </Route> */}
            <Route exact path="/science" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="science" pageSize={this.pageSize} country="us" category="science" />} />

            {/* <Route exact path="/sports">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="sports" pageSize={this.pageSize} country="us" category="sports" /> </Route> */}
            <Route exact path="/sports" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="sports" pageSize={this.pageSize} country="us" category="sports" />} />

            {/* <Route exact path="/technology">  <News setProgress={this.setProgress} apiKey={this.apiKey} key="technology" pageSize={this.pageSize} country="us" category="technology" /> </Route> */}
            <Route exact path="/technology" element={<News setProgress={this.setProgress} apiKey={this.apiKey} key="technology" pageSize={this.pageSize} country="us" category="technology" />} />
          </Routes>
        </Router>

      </div>
    )
  }
}












/**************** Syntax has changed react-router-dom  ************
 
 
 
NOTE: In v6 react-dom switch has been replaced with Routes and Route path 

 ------- Old Syntax  -----------

    import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";

    <Switch>
        <Route path="/home" component={Home} />
    </Switch>



   ---------- New Syntax --------------

    import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

    <Routes>
        <Route path="/home" element={<Home/>} />
    </Routes>

*/