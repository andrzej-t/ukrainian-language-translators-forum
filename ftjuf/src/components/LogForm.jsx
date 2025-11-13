/**
 * @typedef {Object} LogFormResponse
 * @property {string} jwt
 */

import React, {useState} from "react";
import {useToast} from "../hooks/useToast.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import {Link} from "react-router-dom";
import './LogForm.css'


function LogForm() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const {toastRef, toastMessage, setToastMessage} = useToast();

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData(prev => ({...prev, [name]: value}));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:8080/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': '*/*',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'Connection': 'keep-alive'
                },
                body: JSON.stringify(formData)
            });

            const /** @param {LogFormResponse} data */ data = await response.json();

            if (!data.message) {
                localStorage.setItem('jwt', data.jwt);
                setToastMessage("Jesteś zalogowany");
                setFormData({email: '', password: ''}); // clear form
            } else {
                setToastMessage(data.message);
            }
        } catch (error) {
            console.error("Login error:", error);
            setToastMessage("Wystąpił błąd logowania.");
        }
    };

    return (
        <div className="login">
            <form className="form" onSubmit={handleSubmit}>
                <div className="form-outline mb-4">
                    <input
                        name="email"
                        type="email"
                        id="form2Example1"
                        className="form-control"
                        autoComplete="off"
                        value={formData.email}
                        onChange={handleChange}
                    />
                    <label className="form-label" htmlFor="form2Example1">Adres e-mail</label>
                </div>

                <div className="form-outline mb-4">
                    <input
                        name="password"
                        type="password"
                        id="form2Example2"
                        className="form-control"
                        autoComplete="off"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    <label className="form-label" htmlFor="form2Example2">Hasło</label>
                </div>

                <div className="text-center">
                    <p>Nie masz konta? <Link to="/rejestracja" className="blue-link">Zarejestruj się</Link></p>
                </div>

                <button type="submit" className="btn btn-primary btn-block mb-4">
                    Zaloguj się
                </button>

                <div className="row mb-4">
                    <div className="col">
                        <p>Nie pamiętasz hasła? <Link to="/odzyskiwanie" className="blue-link">Odzyskaj
                            hasło</Link></p>
                    </div>
                </div>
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
    );
}

export default LogForm;
