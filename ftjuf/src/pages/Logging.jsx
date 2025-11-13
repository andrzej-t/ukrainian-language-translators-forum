import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import LoggingContent from "../components/LoggingContent.jsx";
import './Logging.css'


function Logging() {

    return (
        <div className="logging">
            <MainHeader/>
            <LoggingContent/>
            <Footer/>
        </div>
    );
}

export default Logging;
