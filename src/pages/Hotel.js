import React from "react";
import "../styles/Hotel.css";

function Hotel() {
    // Recommended hotels with images
    const hotels = [{
            id: 1,
            name: "Grand Palace Hotel",
            pricePerNight: 200,
            rating: 4.5,
            amenities: ["Wi-Fi", "Pool", "Breakfast"],
            image: "https://source.unsplash.com/400x250/?luxury-hotel"
        },
        {
            id: 2,
            name: "Seaside Resort",
            pricePerNight: 350,
            rating: 4.8,
            amenities: ["Wi-Fi", "Beach", "Breakfast"],
            image: "https://source.unsplash.com/400x250/?beach-resort"
        },
        {
            id: 3,
            name: "Mountain Lodge",
            pricePerNight: 150,
            rating: 4.2,
            amenities: ["Wi-Fi", "Hiking Trails", "Breakfast"],
            image: "https://source.unsplash.com/400x250/?mountain-hotel"
        },
        {
            id: 4,
            name: "City Center Inn",
            pricePerNight: 180,
            rating: 4.3,
            amenities: ["Wi-Fi", "Parking", "Breakfast"],
            image: "https://source.unsplash.com/400x250/?city-hotel"
        }
    ];

    return ( <
        div className = "hotel-page" >
        <
        h1 > Recommended Hotels < /h1> <
        div className = "hotel-list" > {
            hotels.map((hotel) => ( <
                div className = "hotel-card"
                key = { hotel.id } >
                <
                img src = { hotel.image }
                alt = { hotel.name }
                /> <
                h3 > { hotel.name } < /h3> <
                p > Price: $ { hotel.pricePerNight }
                / night</p >
                <
                p > Rating: ⭐{ hotel.rating } < /p> <
                p > Amenities: { hotel.amenities.join(", ") } < /p> <
                button className = "book-btn" > Book Now < /button> < /
                div >
            ))
        } <
        /div> < /
        div >
    );
}

export default Hotel; // ✅ Only one default export