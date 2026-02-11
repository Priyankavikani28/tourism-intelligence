import React from "react";
import "../styles/Navbar.css";

function Navbar({ setPage }) {
    return ( <
        div className = "navbar" >
        <
        div className = "logo" > Tourism Intelligence < /div>

        <
        div className = "nav-links" >
        <
        span onClick = {
            () => setPage("home")
        } > Home < /span> <
        span onClick = {
            () => setPage("recommend")
        } > Recommend < /span> <
        span onClick = {
            () => setPage("hotel")
        } > Hotels < /span> <
        span onClick = {
            () => setPage("restaurant")
        } > Restuarant < /span> < /
        div > <
        /div>
    );
}

export default Navbar;