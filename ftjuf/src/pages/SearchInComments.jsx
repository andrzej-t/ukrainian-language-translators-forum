import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import './SearchInComments.css'
import SearchInCommentsContent from "../components/SearchInCommentsContent.jsx";


function SearchInComments() {

    return (
        <div className="search-in-comments">
            <MainHeader/>
            <SearchInCommentsContent/>
            <Footer/>
        </div>
    );
}

export default SearchInComments;
