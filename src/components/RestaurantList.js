import React from "react";

function RestaurantList({ restaurants = [] }) {
    // Show message if no restaurants
    if (restaurants.length === 0) {
        return <p > No restaurants to show. < /p>;
    }

    return ( <
        div style = {
            { display: "flex", gap: "15px", flexWrap: "wrap" } } > {
            restaurants.map((r, index) => ( <
                div key = { index }
                style = {
                    {
                        border: "1px solid #ddd",
                        borderRadius: "8px",
                        padding: "10px",
                        width: "200px",
                        boxShadow: "1px 1px 5px rgba(0,0,0,0.1)",
                    }
                } >
                <
                img src = { r.photo }
                alt = { r.name }
                style = {
                    { width: "100%", borderRadius: "5px" } }
                /> <
                h3 style = {
                    { margin: "5px 0" } } > { r.name } < /h3> <
                p > Cuisine: { r.cuisine } < /p> <
                p > Rating: { r.rating } < /p> <
                /div>
            ))
        } <
        /div>
    );
}

export default RestaurantList;