import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import ConversationContent from "../components/ConversationContent.jsx";
import './Conversation.css'


function Conversation() {

    return (
        <div className="conversation">
            <MainHeader/>
            <ConversationContent/>
            <Footer/>
        </div>
    );
}

export default Conversation;
