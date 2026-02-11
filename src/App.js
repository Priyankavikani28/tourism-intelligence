import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Recommend from "./pages/Recommend";
import RestaurantList from "./components/RestaurantList";
import Hotel from "./pages/Hotel";

function App() {
    const [page, setPage] = useState("home");

    // Sample restaurant data
    const restaurants = [{
            name: "The Spice House",
            cuisine: "Indian",
            rating: 4.5,
            photo: "https://via.placeholder.com/200"
        },
        {
            name: "Pasta Palace",
            cuisine: "Italian",
            rating: 4.2,
            photo: "https://via.placeholder.com/200"
        },
        {
            name: "Sushi World",
            cuisine: "Japanese",
            rating: 4.8,
            photo: "https://via.placeholder.com/200"
        },
    ];

    return ( <
        div >
        <
        Navbar setPage = { setPage }
        />

        { page === "home" && < Home / > } { page === "recommend" && < Recommend / > } { page === "hotel" && < Hotel / > } {
            page === "restaurant" && < RestaurantList restaurants = { restaurants }
            />} < /
            div >
        );
    }

    export default App;