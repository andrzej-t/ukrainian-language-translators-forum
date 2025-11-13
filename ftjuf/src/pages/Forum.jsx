import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import './Forum.css'
import ForumContent from "../components/ForumContent.jsx";


function Forum() {

    return (
        <div className="forum">
            <MainHeader/>
            <ForumContent/>
            <Footer/>
        </div>
    );
}

export default Forum;
