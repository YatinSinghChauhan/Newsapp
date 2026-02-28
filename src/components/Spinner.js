// Spinner code from https://mhnpd.github.io/react-loader-spinner/


import React, { Component } from 'react'
import { TailSpin } from 'react-loader-spinner'

export default class spinner extends Component {
    render() {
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
}
