import MainHeader from "../components/MainHeader.jsx";
import './News.css'
import Footer from "../components/Footer.jsx";
import NewsContent from "../components/NewsContent.jsx";


function News() {

    return (
        <div className="news">
            <MainHeader/>
            <NewsContent/>
            <Footer/>
        </div>
    );
}

export default News;
