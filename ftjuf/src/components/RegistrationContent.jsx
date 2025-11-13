import React, {useState} from "react";
import {useToast} from "../hooks/useToast.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import './RegistrationContent.css';


function RegistrationContent() {
    const [form, setForm] = useState({
        nickname: '',
        email: '',
        password: ''
    });

    const [loading, setLoading] = useState(false);

    const {toastRef, toastMessage, setToastMessage} = useToast();

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!form.nickname || !form.email || !form.password) {
            setToastMessage("Wszystkie pola są wymagane.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:8080/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            });

            const data = await response.json();

            setToastMessage(data.message || "Rejestracja zakończona.");
            setForm({nickname: '', email: '', password: ''});

        } catch (err) {
            console.error(err);
            setToastMessage("Wystąpił błąd w rejestracji.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-content">
            <div className="rejestracja-content">
                <div className="registration-content">
                    <form className="form" onSubmit={handleSubmit}>
                        <div className="form-outline mb-4">
                            <label htmlFor="nickname" className="form-label">
                                Nazwa użytkownika<br/>
                                <small>(Tę nazwę będą widzieć pozostali użytkownicy)</small>
                            </label>
                            <input
                                id="nickname"
                                name="nickname"
                                type="text"
                                className="form-control"
                                value={form.nickname}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>

                        <div className="form-outline mb-4">
                            <label htmlFor="email" className="form-label">Adres e-mail</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                className="form-control"
                                value={form.email}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>

                        <div className="form-outline mb-4">
                            <label htmlFor="password" className="form-label">Hasło</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                className="form-control"
                                value={form.password}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block mb-4"
                            disabled={loading}
                        >
                            {loading ? 'Rejestrowanie...' : 'Zarejestruj się'}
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

export default RegistrationContent;
