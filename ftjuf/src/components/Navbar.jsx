import {Link, useNavigate} from "react-router-dom";
import {useToast} from "../hooks/useToast.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import NextBtn from "./NextBtn.jsx";
import PrevBtn from "./PrevBtn.jsx";
import './Navbar.css';


function Navbar() {
    const navigate = useNavigate();

    const {toastRef, toastMessage, setToastMessage} = useToast();

    const logoutFnc = async (event) => {
        event.preventDefault();

        const jwt = localStorage.getItem("jwt");
        if (!jwt) {
            setToastMessage("Nie jesteś zalogowany.");
            return;
        }

        try {
            const response = await fetch("http://localhost:8080/auth/logout", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${jwt}`,
                },
            });

            const text = await response.text();
            let message;

            try {
                const json = JSON.parse(text);
                message = json.message;
            } catch {
                message = null;
            }

            localStorage.removeItem("jwt");
            setToastMessage(message || "Jesteś wylogowany.");

            setTimeout(() => {
                navigate("/aktualnosci");
            }, 2000);
        } catch (error) {
            console.error("Logout error:", error);
            setToastMessage("Wystąpił błąd przy wylogowywaniu.");
        }
    };

    return (
        <div className="nav-container">
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container-fluid">
                    <div className="quick-nav">
                        <PrevBtn/>
                        <NextBtn/>
                    </div>

                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"/>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link to="/logowanie" className="nav-link">Logowanie</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/" className="nav-link">O stronie</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/forum" className="nav-link">Forum</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/aktualnosci" className="nav-link">Aktualności</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/kontakt" className="nav-link">Kontakt</Link>
                            </li>
                            <li className="nav-item">
                                <span
                                    role="button"
                                    className="nav-link"
                                    style={{cursor: 'pointer'}}
                                    onClick={logoutFnc}
                                >
                                  Wyloguj się
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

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

export default Navbar;
