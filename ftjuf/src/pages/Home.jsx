import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import './Home.css'
import HomeContent from "../components/HomeContent.jsx";


function Home() {

    return (
        <div className="home">
            <MainHeader/>
            <HomeContent/>
            <Footer/>
        </div>
    );
}

export default Home;
