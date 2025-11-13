/**
 * @typedef {Object} Post
 * @property {string} nickname
 * @property {string} content
 * @property {string} createdAt
 */

/** @type {[Post|null, Function]} */

import React, {useEffect, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import './PostDetails.css'


function PostDetails() {

    const [post, setPost] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();

    const postId = searchParams.get("postId");

    function parseCustomDate(dateStr) {
        const [datePart, timePart] = dateStr.split(' ');
        const [day, month, year] = datePart.split('.');
        return new Date(`${year}-${month}-${day}T${timePart}`);
    }

    useEffect(() => {
        if (!postId) {
            setError("Brak identyfikatora posta.");
            setLoading(false);
            return;
        }

        const fetchPost = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/v1/post/get?postId=${postId}`, {
                    headers: {
                        "Content-Type": "application/json"
                    }
                });

                const data = await response.json();

                if (data.message) {
                    setError(data.message);
                } else {
                    setPost(data);
                }
            } catch (err) {
                console.error("Error fetching post:", err);
                setError("Błąd podczas pobierania posta.");
            } finally {
                setLoading(false);
            }
        };

        fetchPost().catch((error) => {
            console.error("Error fetching post: ", error)
        });
    }, [postId]);

    if (loading) return <div>Ładowanie posta...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!post) return null;

    return (
        <table className="table">
            <thead>
            <tr>
                <th scope="col" style={{width: "10%"}}>Autor</th>
                <th scope="col" style={{width: "80%"}}>Treść</th>
                <th scope="col" style={{width: "10%"}}>Data</th>
            </tr>
            </thead>
            <tbody>
            <tr>
                <td>{post.nickname}</td>
                <td>{post.content}</td>
                <td>{new Date(parseCustomDate(post.createdAt)).toLocaleString()}</td>
            </tr>
            </tbody>
        </table>
    );
}

export default PostDetails;
