import React, {useState} from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './ContactForm.css';


function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        content: ''
    });

    const [statusMessage, setStatusMessage] = useState('');

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.email.trim() || !formData.content.trim()) {
            setStatusMessage("Proszę uzupełnić wszystkie pola.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/api/v1/mail/send", {
                method: 'POST',
                headers: {
                    'Authorization': 'Bearer ' + localStorage.jwt,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            let data = {};
            try {
                data = await response.json();
            } catch (jsonError) {
                console.warn("Response JSON parse failed:", jsonError);
            }

            if (response.ok) {
                setStatusMessage("Wiadomość została wysłana.");
                setFormData({name: '', email: '', content: ''});
            } else {
                setStatusMessage(data.message || "Błąd podczas wysyłania wiadomości.");
            }

        } catch (error) {
            console.error("Błąd sieci:", error);
            setStatusMessage("Błąd sieci podczas wysyłania wiadomości.");
        }
    };

    return (
        <div className="contact-form">
            <form className="form-contact" onSubmit={handleSubmit}>
                <div className="form-outline mb-4">
                    <input
                        name="name"
                        type="text"
                        className="form-control"
                        autoComplete="off"
                        placeholder="Nazwa użytkownika"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-outline mb-4">
                    <input
                        name="email"
                        type="email"
                        className="form-control"
                        autoComplete="off"
                        placeholder="Adres e-mail"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                        <textarea
                            className="form-control"
                            name="content"
                            rows="5"
                            style={{width: "100%", margin: "10px 0 0 0"}}
                            placeholder="Wiadomość"
                            autoComplete="off"
                            value={formData.content}
                            onChange={handleChange}
                        ></textarea>
                </div>
                <button
                    className="btn btn-info btn-block custom-submit-button"
                    type="submit"
                >
                    Wyślij
                </button>

                {statusMessage && (
                    <div className="alert mt-3" role="alert">
                        {statusMessage}
                    </div>
                )}
            </form>
        </div>
    );
}

export default ContactForm;
