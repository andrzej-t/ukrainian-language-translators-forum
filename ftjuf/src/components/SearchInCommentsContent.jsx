import React, {useEffect, useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './SearchInCommentsContent.css';


function SearchInCommentsContent() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const searchedText = searchParams.get('text');
    const [comments, setComments] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [error, setError] = useState(null);
    const pageSize = 10;

    useEffect(() => {
        if (!searchedText) return;

        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8080/api/v1/comment/search?text=${encodeURIComponent(searchedText)}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({pageNo: currentPage, pageSize})
                });

                const data = await response.json();

                if (data.message) {
                    setError(data.message);
                } else {
                    setComments(data.content);
                    setTotalPages(data.totalPages);
                    setError(null);
                }
            } catch (err) {
                console.error("Fetch error:", err);
                setError("Wystąpił błąd podczas pobierania danych.");
            }
        };

        fetchData().catch((error) => {
            console.error("Error fetching comments: ", error)
        });
    }, [searchedText, currentPage]);

    const handleNextPage = () => {
        if (currentPage + 1 < totalPages) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const handlePrevPage = () => {
        if (currentPage > 0) {
            setCurrentPage(prev => prev - 1);
        }
    };

    const handleRowClick = (postId) => {
        navigate(`/konwersacja?postId=${postId}`);
    };

    return (
        <div className="search-in-comments-content">
            <div className="container-conversation">
                <div className="conversation-content">
                    <div className="conversation-table-container">

                        <div className="forum-header"><b>WYNIKI WYSZUKIWANIA W KOMENTARZACH</b></div>

                        <div className="search-table-comments">
                            <table className="table">
                                <thead>
                                <tr>
                                    <th style={{width: "10%"}}>Autor</th>
                                    <th style={{width: "80%"}}>Komentarz</th>
                                    <th style={{width: "10%"}}>Data</th>
                                </tr>
                                </thead>
                                <tbody>
                                {error && (
                                    <tr>
                                        <td colSpan="3" className="text-danger">{error}</td>
                                    </tr>
                                )}
                                {comments.length === 0 && !error && (
                                    <tr>
                                        <td colSpan="3">Brak wyników wyszukiwania.</td>
                                    </tr>
                                )}
                                {comments.map(comment => (
                                    <tr key={comment.id} onClick={() => handleRowClick(comment.postId)}
                                        style={{cursor: "pointer"}}>
                                        <td>{comment.nickname}</td>
                                        <td dangerouslySetInnerHTML={{__html: comment.content}}/>
                                        <td>{comment.createdAt}</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div className="pagination-container">
                <div className="page-counter">
                    Stron z wynikami: {totalPages}
                </div>

                <div className="btn-group" role="group" aria-label="Paginacja">
                    <button type="button" className="btn btn-secondary" onClick={handlePrevPage}
                            disabled={currentPage === 0}>
                        &lt;&lt; Poprzednia
                    </button>
                    <button type="button" className="btn btn-secondary" disabled>
                        {currentPage + 1}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={handleNextPage}
                            disabled={currentPage + 1 >= totalPages}>
                        Następna &gt;&gt;
                    </button>
                </div>
            </div>
        </div>
    );
}

export default SearchInCommentsContent;
