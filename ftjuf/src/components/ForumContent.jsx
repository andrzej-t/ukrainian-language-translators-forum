/**
 * @typedef {Object} Post
 * @property {number} postId
 * @property {number} numberOfComments
 */

/**
 * @typedef {Object} PostResponse
 * @property {number} number
 * @property {number} totalPages
 * @property {Post[]} content
 * @property {string} [message]
 */

/** @type {[Post|null, Function]} */

import React, {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useToast} from "../hooks/useToast.js";
import 'bootstrap/dist/css/bootstrap.min.css';
import './ForumContent.css';


function ForumContent() {

    const [posts, setPosts] = useState([]);
    const [content, setContent] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const {toastRef, toastMessage, setToastMessage} = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        fetchPosts(currentPage);
    }, [currentPage]);

    const fetchPosts = (page) => {
        fetch("http://localhost:8080/api/v1/post/getAll", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({pageNo: page, pageSize: 12})
        })
            .then(res => res.json())
            .then(/** @param {PostResponse} data */data => {
                if (data.message) {
                    setToastMessage(data.message);
                } else {
                    setPosts(data.content);
                    setCurrentPage(data.number);
                    setTotalPages(data.totalPages);
                }
            })
            .catch(err => {
                console.error("Błąd ładowania postów:", err);
                setToastMessage("Błąd ładowania postów");
            });

    };

    const handleAddPost = (e) => {
        e.preventDefault();
        if (content.trim() === "") {
            setToastMessage("Treść posta nie może być pusta");
            return;
        }

        fetch("http://localhost:8080/api/v1/post/create", {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer ' + localStorage.jwt,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({content})
        })
            .then(res => res.json().then(body => ({status: res.status, body})))
            .then(({status, body}) => {
                if (status === 200) {
                    setToastMessage("Post został dodany");
                    setContent("");
                    fetchPosts(0);
                } else {
                    setToastMessage(body.message || "Błąd podczas dodawania posta");
                }
            })
            .catch(() => setToastMessage("Wystąpił błąd"));
    };

    const handleSearch = (type) => {
        if (content.trim() === "") {
            setToastMessage("Wpisz wyszukiwaną treść");
            return;
        }
        const route = type === 'posts' ? '/posty-wyniki' : '/komentarze-wyniki';
        navigate(`${route}?text=${encodeURIComponent(content)}`);
    };

    return (
        <div className="forum-content">
            <div className="forum-container-content">
                <div className="post-editor-container">
                    <form onSubmit={handleAddPost} className="form-editor">
                        <div className="form-group">
                            <textarea
                                className="form-control"
                                rows="3"
                                style={{width: "75%", marginTop: "10px"}}
                                placeholder="Wpisz treść posta"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                autoComplete="off"
                            />
                        </div>

                        <div className="mt-2">
                            <button type="submit" className="btn btn-primary">
                                Dodaj post
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSearch('posts')}
                                className="btn btn-primary ms-2"
                            >
                                Znajdź w postach
                            </button>
                            <button
                                type="button"
                                onClick={() => handleSearch('comments')}
                                className="btn btn-primary ms-2"
                            >
                                Znajdź w komentarzach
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
                        </div>
                    </form>
                </div>

                <div className="posts-table-container1">
                    <div className="posts-table-container2">
                        <div className="forum-header"><b>WSZYSTKIE POSTY</b></div>

                        <div className="posts-table">
                            <table className="table">
                                <thead>
                                <tr>
                                    <th style={{width: "10%"}}>Autor</th>
                                    <th style={{width: "75%"}}>Post</th>
                                    <th style={{width: "10%"}}>Data</th>
                                    <th style={{width: "5%"}}>Komentarze</th>
                                </tr>
                                </thead>
                                <tbody>
                                {posts.map((post) => (
                                    <tr
                                        key={post.postId}
                                        onClick={() => navigate(`/konwersacja?postId=${post.postId}`)}
                                        style={{cursor: "pointer"}}
                                    >
                                        <td>{post.nickname}</td>
                                        <td>{post.content}</td>
                                        <td>{post.createdAt}</td>
                                        <td>{post.numberOfComments}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pagination-container mt-3">
                <div className="page-counter">Stron z postami: {totalPages}</div>

                <div className="btn-group" role="group">
                    <button
                        className="btn btn-secondary"
                        disabled={currentPage <= 0}
                        onClick={() => setCurrentPage((p) => p - 1)}
                    >
                        &lt;&lt; Poprzednia
                    </button>
                    <button className="btn btn-secondary" disabled>
                        {currentPage + 1}
                    </button>
                    <button
                        className="btn btn-secondary"
                        disabled={currentPage + 1 >= totalPages}
                        onClick={() => setCurrentPage((p) => p + 1)}
                    >
                        Następna &gt;&gt;
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ForumContent;
