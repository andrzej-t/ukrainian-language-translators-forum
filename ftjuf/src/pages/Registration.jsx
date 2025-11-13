import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import './Registration.css'
import RegistrationContent from "../components/RegistrationContent.jsx";


function Registration() {

    return (
        <div className="registartion">
            <MainHeader/>
            <RegistrationContent/>
            <Footer/>
        </div>
    );
}

export default Registration;
