import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import './SearchInPosts.css'
import SearchInPostsContent from "../components/SearchInPostsContent.jsx";


function SearchInPosts() {

    return (
        <div className="search-in-posts">
            <MainHeader/>
            <SearchInPostsContent/>
            <Footer/>
        </div>
    );
}

export default SearchInPosts;
