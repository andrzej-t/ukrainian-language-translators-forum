import MainHeader from "../components/MainHeader.jsx";
import Footer from "../components/Footer.jsx";
import ContactContent from "../components/ContactContent.jsx";
import './Contact.css'


function Contact() {

    return (
        <div className="contact">
            <MainHeader/>
            <ContactContent/>
            <Footer/>
        </div>
    );
}

export default Contact;
