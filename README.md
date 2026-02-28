# Getting Started with Create React App

In the project directory, you can run:
### `npm start`
Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

To learn React, check out the [React documentation](https://reactjs.org/).





##  NOTE: In v6 react-dom switch has been replaced with Routes and Route path 

 SYNTAX CHANGED IN REACT ROUTER DOM
 
#  `Old Syntax React Router Dom in App.js` 

    import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";

    <Switch>
        <Route path="/home" component={Home} />
    </Switch>`



#   `New Syntax React Router Dom in App.js`

   import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

    <Routes>
        <Route path="/home" element={<Home/>} />
    </Routes>`














### WEBSITES USED IN THIS PROJECT

# NEWS API - `https://newsapi.org/`, KEY - `d825ca34111e40dd8643b075520fcac2` AND EMAIL - `yatinsingh8080@gmail.com`

# React Top Loading Bar -  `https://www.npmjs.com/package/react-top-loading-bar`

# React Infinite Scroll - `https://www.npmjs.com/package/react-infinite-scroll-component`

# React-router dom - `https://v5.reactrouter.com/web/guides/quick-start`

# React - `https://react.dev/learn`

# React Spinner - `https://mhnpd.github.io/react-loader-spinner/docs/intro/`