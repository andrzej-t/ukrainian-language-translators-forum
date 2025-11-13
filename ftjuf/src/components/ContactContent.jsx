import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import ContactForm from "./ContactForm.jsx";
import './ContactContent.css'


function ContactContent() {

    return (
        <div className="contact-content" data-testid="contact-content">
            <ContactForm/>
        </div>
    );

}

export default ContactContent
