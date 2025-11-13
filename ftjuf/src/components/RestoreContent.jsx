import React, {useState} from "react";
import {useNavigate} from 'react-router-dom';
import {useToast} from "../hooks/useToast.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import './RestoreContent.css';


function RestoreContent() {
    const [form, setForm] = useState({
        email: '',
        password: ''
    });

    const {toastRef, toastMessage, setToastMessage} = useToast();

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.email || !form.password) {
            setToastMessage("Uzupełnij wszystkie pola.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch("http://localhost:8080/api/v1/pass/email", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            if (response.ok) {
                setToastMessage("Aby dokończyć zmianę hasła, kliknij w link aktywacyjny wysłany na podany e-mail.");
                setForm({email: '', password: ''});
                navigate('/logowanie')
            } else {
                setToastMessage(data.message || "Wystąpił błąd.");
            }
        } catch (err) {
            console.error("Błąd przy zmianie hasła:", err);
            setToastMessage("Wystąpił błąd sieci.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-content">
            <div className="restore-content">
                <div className="restore-container">
                    <form className="form-restore" onSubmit={handleSubmit}>
                        <div className="form-outline mb-4">
                            <input
                                id="form2Example1"
                                name="email"
                                type="email"
                                className="form-control"
                                autoComplete="off"
                                value={form.email}
                                onChange={handleChange}
                            />
                            <label className="form-label" htmlFor="form2Example1">Adres e-mail</label>
                        </div>

                        <div className="form-outline mb-4">
                            <input
                                id="form2Example2"
                                name="password"
                                type="password"
                                className="form-control"
                                autoComplete="off"
                                value={form.password}
                                onChange={handleChange}
                            />
                            <label className="form-label" htmlFor="form2Example2">Nowe hasło</label>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block mb-4"
                            disabled={loading}
                        >
                            {loading ? "Przetwarzanie..." : "Zmień hasło"}
                        </button>
                    </form>
                    <div
                        ref={toastRef}
                        className="toast position-fixed bottom-0 end-0 m-3 text-white bg-primary"
                        role="alert"
                        aria-live="assertive"
                        aria-atomic="true"
                    >
                        <div className="toast-header bg-primary text-white">
                            <strong className="me-auto">Powiadomienie</strong>
                            <button
                                type="button"
                                className="btn-close btn-close-white"
                                data-bs-dismiss="toast"
                                aria-label="Zamknij"
                                onClick={() => {
                                    setToastMessage('');
                                }}
                            />
                        </div>
                        <div className="toast-body">{toastMessage}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RestoreContent;
