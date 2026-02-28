// Spinner code from https://mhnpd.github.io/react-loader-spinner/

// **********  CHANGING CLASS BASED SPINNER.JS COMPONENT INTO FUNCTION BASED COMPONENT     ***********


import React, { Component } from 'react'
import { TailSpin } from 'react-loader-spinner'

const  SpinnerFunc =()=> {
        return (
          <div >
                <div className="sc-Qotzb.bLjrEU" style={{ display: "flex", justifyContent: "center", padding: "5px 5px"}}>

                    <TailSpin

                        visible={true}
                        height="40"
                        width="40"
                        color="black"
                        ariaLabel="tail-spin-loading"
                        radius="1"
                        wrapperStyle={{}}
                        wrapperClass=""

                    />
                </div>
            </div>
        )
   
} 
export default SpinnerFunc