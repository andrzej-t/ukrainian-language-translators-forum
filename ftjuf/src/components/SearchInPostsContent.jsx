import React, {useCallback, useEffect, useState} from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../pages/SearchInPosts.css';
import {useNavigate, useSearchParams} from 'react-router-dom';
import './SearchInPostsContent.css'


function SearchInPostsContent() {
    const [posts, setPosts] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [error, setError] = useState(null);
    const [searchParams] = useSearchParams();
    const searchedText = searchParams.get("text");
    const navigate = useNavigate();

    const fetchPosts = useCallback(async (pageNo) => {
        try {
            const response = await fetch(`http://localhost:8080/api/v1/post/search?text=${searchedText}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    pageNo: pageNo,
                    pageSize: 10
                })
            });

            const data = await response.json();

            if (data.message) {
                setError(data.message);
                setPosts([]);
            } else {
                setPosts(data.content);
                setCurrentPage(data.number);
                setTotalPages(data.totalPages);
                setError(null);
            }
        } catch (err) {
            console.error("Błąd:", err);
            setError("Wystąpił błąd podczas pobierania postów.");
        }
    }, [searchedText]);

    useEffect(() => {
        fetchPosts(currentPage).catch((error) => {
            console.error("Error fetching post: ", error);
        });
    }, [currentPage, fetchPosts]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/v1/post/search?text=${searchedText}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        pageNo: currentPage,
                        pageSize: 10
                    })
                });

                const data = await response.json();

                if (data.message) {
                    setError(data.message);
                    setPosts([]);
                } else {
                    setPosts(data.content);
                    setCurrentPage(data.number);
                    setTotalPages(data.totalPages);
                    setError(null);
                }
            } catch (err) {
                console.error("Błąd:", err);
                setError("Wystąpił błąd podczas pobierania postów.");
            }
        };

        fetchPosts().catch((error) => {
            console.error("Error fetching post: ", error);
        });
    }, [currentPage, searchedText]);


    const handleRowClick = (postId) => {
        navigate(`/konwersacja?postId=${postId}`);
    };

    const handlePrev = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNext = () => {
        if (currentPage + 1 < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    return (
        <div className="search-in-posts-content">
            <div className="posts-table-container">
                <div className="forum-header"><b>WYNIKI WYSZUKIWANIA W POSTACH</b></div>

                {error && <div className="alert alert-danger">{error}</div>}

                <div className="posts-table">
                    <table className="table">
                        <thead>
                        <tr>
                            <th scope="col" style={{width: "10%"}}>Autor</th>
                            <th scope="col" style={{width: "75%"}}>Post</th>
                            <th scope="col" style={{width: "10%"}}>Data</th>
                            <th scope="col" style={{width: "5%"}}>Komentarze</th>
                        </tr>
                        </thead>
                        <tbody>
                        {posts.map((post) => (
                            <tr key={post.postId} onClick={() => handleRowClick(post.postId)}
                                style={{cursor: "pointer"}}>
                                <td>{post.nickname}</td>
                                <td dangerouslySetInnerHTML={{__html: post.content}}/>
                                <td>{new Date(post.createdAt).toLocaleString()}</td>
                                <td>{post.numberOfComments}</td>
                            </tr>
                        ))}
                        {posts.length === 0 && (
                            <tr>
                                <td colSpan="4">Brak wyników.</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="pagination-container">
                <div className="page-counter">
                    Stron z wynikami: {totalPages}
                </div>

                <div className="btn-group" role="group">
                    <button className="btn btn-secondary" onClick={handlePrev} disabled={currentPage === 0}>
                        &lt;&lt; Poprzednia
                    </button>
                    <button className="btn btn-secondary" disabled>
                        {currentPage + 1}
                    </button>
                    <button className="btn btn-secondary" onClick={handleNext} disabled={currentPage + 1 >= totalPages}>
                        Następna &gt;&gt;
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SearchInPostsContent;
