import React, { useState, useEffect } from "react";

function HeroSection() {

    const images = [
        "/sunny-yadav-RuTDfYrmHI0-unsplash.jpg"
    ];

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    return ( <
        div style = {
            {
                height: "100vh",
                backgroundImage: `url(${images[currentImage]})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat"
            }
        } >
        <
        div style = {
            {
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                textAlign: "center"
            }
        } >
        <
        h1 style = {
            { fontSize: "60px" }
        } >
        Explore the World Intelligently <
        /h1>

        <
        p style = {
            { fontSize: "20px", marginTop: "20px" }
        } >
        Luxury travel planning powered by smart tourism insights <
        /p>

        <
        button style = {
            {
                marginTop: "30px",
                padding: "12px 30px",
                fontSize: "16px",
                backgroundColor: "#d4af37",
                border: "none",
                cursor: "pointer"
            }
        } >
        Get Started <
        /button> < /
        div > <
        /div>
    );
}

export default HeroSection;