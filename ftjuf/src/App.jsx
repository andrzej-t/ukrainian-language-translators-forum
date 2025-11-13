import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home";
import React from "react";
import Logging from "./pages/Logging.jsx";
import Forum from "./pages/Forum.jsx";
import News from "./pages/News.jsx";
import Contact from "./pages/Contact.jsx";
import Navbar from "./components/Navbar.jsx";
import Conversation from "./pages/Conversation.jsx";
import SearchInComments from "./pages/SearchInComments.jsx";
import SearchInPosts from "./pages/SearchInPosts.jsx";
import Registration from "./pages/Registration.jsx";
import Restore from "./pages/Restore.jsx";
import PostDetails from "./components/PostDetails.jsx";


function App() {
    return (
        <>
            <Navbar/>
            <main className="main-content">
                <Routes>
                    <Route path="/logowanie" element={<Logging/>}/>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/forum" element={<Forum/>}/>
                    <Route path="/aktualnosci" element={<News/>}/>
                    <Route path="/kontakt" element={<Contact/>}/>
                    <Route path="/konwersacja/*" element={<Conversation/>}/>
                    <Route path="/komentarze-wyniki/*" element={<SearchInComments/>}/>
                    <Route path="/posty-wyniki/*" element={<SearchInPosts/>}/>
                    <Route path="/rejestracja" element={<Registration/>}/>
                    <Route path="/odzyskiwanie" element={<Restore/>}/>
                    <Route path="/post" element={<PostDetails/>}/>
                </Routes>
            </main>
        </>
    );
}

export default App;
