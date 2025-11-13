import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import AboutSite from "./AboutSite.jsx";
import Photo from "./Photo.jsx";
import AboutAuth from "./AboutAuth.jsx";
import Stats from "./Stats.jsx";
import './HomeContent.css';


function HomeContent() {

    return <div className="home-content">
        <div className="home-container-content">
            <div className="about-content">
                <AboutSite/>
                <div className="photo-auth-container">
                    <div className="photo-wrapper">
                        <Photo/>
                    </div>
                    <AboutAuth/>
                </div>
            </div>
            <Stats/>
        </div>
    </div>
}

export default HomeContent
