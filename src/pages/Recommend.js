import React, { useState } from "react";
import "../styles/Recommend.css";

function Recommend() {
    const [budget, setBudget] = useState("");
    const [weather, setWeather] = useState("");
    const [results, setResults] = useState([]);

    const allRecommendations = [
        { id: 1, title: "Paris", price: 1200, weather: "Cold" },
        { id: 2, title: "Maldives", price: 3000, weather: "Hot" },
        { id: 3, title: "Kenya Safari", price: 2500, weather: "Hot" },
        { id: 4, title: "Tokyo", price: 1800, weather: "Moderate" },
        { id: 5, title: "Switzerland", price: 2200, weather: "Cold" },
    ];

    const handleSearch = () => {
        const filtered = allRecommendations.filter((item) => {
            const budgetMatch = budget ? item.price <= parseInt(budget) : true;
            const weatherMatch = weather ? item.weather === weather : true;
            return budgetMatch && weatherMatch;
        });
        setResults(filtered);
    };

    return ( <
        div className = "recommend-page" >
        <
        h1 > Find Your Ideal Destination < /h1>

        <
        div className = "filters" >
        <
        div className = "filter-item" >
        <
        label > Budget($) < /label> <
        select value = { budget }
        onChange = {
            (e) => setBudget(e.target.value)
        } >
        <
        option value = "" > Any < /option> <
        option value = "1500" > Up to 1500 < /option> <
        option value = "2500" > Up to 2500 < /option> <
        option value = "3500" > Up to 3500 < /option> < /
        select > <
        /div>

        <
        div className = "filter-item" >
        <
        label > Weather < /label> <
        select value = { weather }
        onChange = {
            (e) => setWeather(e.target.value)
        } >
        <
        option value = "" > Any < /option> <
        option value = "Hot" > Hot < /option> <
        option value = "Moderate" > Moderate < /option> <
        option value = "Cold" > Cold < /option> < /
        select > <
        /div>

        <
        button className = "search-btn"
        onClick = { handleSearch } > Search < /button> < /
        div >

        <
        div className = "recommend-list" > {
            results.length > 0 ? (
                results.map((item) => ( <
                    div className = "recommend-card"
                    key = { item.id } >
                    <
                    h2 > { item.title } < /h2> <
                    p > Price: $ { item.price } < /p> <
                    p > Weather: { item.weather } < /p> <
                    button className = "book-btn" > Book Now < /button> < /
                    div >
                ))
            ) : ( <
                p className = "no-results" > Select filters and click Search to see recommendations. < /p>
            )
        } <
        /div> < /
        div >
    );
}
export default Recommend;