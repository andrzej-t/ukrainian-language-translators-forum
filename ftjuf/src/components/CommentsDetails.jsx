import React, {useEffect, useState} from "react";
import './CommentsDetails.css'


function CommentsDetails() {
    const [comments, setComments] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    function parseCustomDate(dateStr) {
        const [datePart, timePart] = dateStr.split(' ');
        const [day, month, year] = datePart.split('.');
        return new Date(`${year}-${month}-${day}T${timePart}`);
    }

    useEffect(() => {
        const postId = new URLSearchParams(window.location.search).get("postId");

        if (!postId) {
            setError("Brak identyfikatora posta.");
            setLoading(false);
            return;
        }

        const fetchComments = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/v1/comment/getAllByPost?postId=${postId}`);
                const data = await response.json();
                if (!Array.isArray(data)) {
                    console.error("Nieoczekiwany format odpowiedzi.", data)
                    setError(data?.message || "Nieoczekiwany format odpowiedzi.");
                    return;
                }
                setComments(data);
            } catch (err) {
                console.error("Błąd podczas pobierania komentarzy:", err);
                setError(err.message || "Wystąpił błąd sieci.");
            } finally {
                setLoading(false);
            }
        };

        fetchComments().catch((error) => {
            console.error("Error fetching comments: ", error)
        });
    }, []);

    if (loading) {
        return (
            <>
                <tr>
                    <td colSpan="3">Ładowanie komentarzy...</td>
                </tr>
            </>
        );
    }

    if (error) {
        return (
            <>
                <tr>
                    <td colSpan="3" className="alert">{error}</td>
                </tr>
            </>
        );
    }

    if (!comments.length) {
        return (
            <>
                <tr>
                    <td colSpan="3">Brak komentarzy.</td>
                </tr>
            </>
        );
    }

    return (
        <>
            {comments.map((comment) => (
                <tr className="comment-row" key={comment.id}>
                    <td style={{width: "10%"}}>{comment.nickname}</td>
                    <td style={{width: "80%"}}>{comment.content}</td>
                    <td style={{width: "10%"}}>{new Date(parseCustomDate(comment.createdAt)).toLocaleString()}</td>
                </tr>

            ))}
        </>
    );
}

export default CommentsDetails;
