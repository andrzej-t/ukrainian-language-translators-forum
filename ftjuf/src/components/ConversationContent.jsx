import React, {useState} from "react";
import {useToast} from "../hooks/useToast.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import PostDetails from '../components/PostDetails.jsx';
import CommentsDetails from "./CommentsDetails.jsx";
import './ConversationContent.css'


function ConversationContent() {
    const [content, setContent] = useState("");

    const {toastRef, toastMessage, setToastMessage} = useToast();

    const getPostId = () => {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get("postId");
    };

    const submitComment = async (postId, comment) => {
        if (!postId) {
            setToastMessage("Brak identyfikatora posta.");
            return false;
        }
        try {
            const response = await fetch(`http://localhost:8080/api/v1/comment/add?postId=${postId}`, {
                method: "POST",
                headers: {Authorization: "Bearer " + localStorage.jwt},
                body: comment,
            });

            const result = await response.json();
            if (response.ok) {
                setToastMessage("Komentarz został dodany");
                return true;
            } else {
                setToastMessage(result.message || "Wystąpił błąd podczas dodawania komentarza.");
                return false;
            }
        } catch (error) {
            console.error("Błąd podczas dodawania komentarza:", error);
            setToastMessage("Wystąpił błąd.");
            return false;
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const trimmedContent = content.trim();
        if (!trimmedContent) {
            setToastMessage("Komentarz nie może być pusty.");
            return;
        }

        const postId = getPostId();
        const success = await submitComment(postId, trimmedContent);
        if (success) {
            setContent("");
            window.location.reload();
        }
    };

    return (
        <div className="conversation-content">
            <div className="conversation-table-container">
                <div className="conversation-header"><b>WYBRANA KONWERSACJA</b></div>
                <div className="conversation-table">
                    <PostDetails/>
                </div>

                <div className="conversation-table-comments">
                    <table className="table">
                        <thead>
                        <tr>
                            <th scope="col" style={{width: "10%"}}>Autor</th>
                            <th scope="col" style={{width: "80%"}}>Komentarz</th>
                            <th scope="col" style={{width: "10%"}}>Data</th>
                        </tr>
                        </thead>
                        <tbody>
                        <CommentsDetails/>
                        </tbody>
                    </table>
                </div>

            </div>

            <div className="comment-editor-container">
                <form className="form-editor" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <textarea
                            className="form-control"
                            name="content"
                            rows="5"
                            style={{width: "75%"}}
                            autoComplete="off"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                        />
                    </div>
                    <button
                        id="button"
                        type="submit"
                        className="btn btn-primary btn-block mb-4"
                        style={{display: "inline-block", margin: "10px"}}
                    >
                        Skomentuj
                    </button>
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
                </form>
            </div>
        </div>
    );
}

export default ConversationContent;
