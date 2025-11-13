/**
 * @typedef {Object} Item
 * @property {string} picturePath
 */

import React, {useCallback, useEffect, useState} from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './NewsContent.css';
import Stats from "./Stats.jsx";


function NewsContent() {

    const [newsData, setNewsData] = useState([]);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const pageSize = 6;

    const showAlert = (message) => alert(message);


    const fetchNews = useCallback(async (pageNo = 0) => {
        try {
            const response = await fetch("http://localhost:8080/api/v1/news/all", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({pageNo, pageSize}),
            });

            const data = await response.json();

            if (data.message) {
                showAlert(data.message);
                return;
            }

            setNewsData(data.content);
            setCurrentPage(data.number);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error("Błąd podczas pobierania wiadomości:", error);
            showAlert("Nie udało się pobrać wiadomości.");
        }
    }, [pageSize]);

    useEffect(() => {
        fetchNews(currentPage).catch(err => {
            console.error("Błąd ładowania aktualności:", err);
            alert("Błąd ładowania aktualności");
        });
    }, [currentPage, fetchNews]);

    return (
        <div className="news-content">
            <div className="news-container1-content">
                <div className="news-container2-content">
                    <div className="news-table-container">
                        <table className="news-table">
                            <thead>
                            <tr>
                            </tr>
                            </thead>
                            <tbody>
                            {newsData.map((item, index) => (
                                <tr key={index}>
                                    <td style={{
                                        borderBottom: '1px solid silver',
                                        padding: '10px',
                                        verticalAlign: 'top',
                                        textAlign: 'left'
                                    }}>
                                        <img src={`http://localhost:8080${/** @param {Item} item */item.picturePath}`}
                                             alt="obrazek"/>
                                    </td>
                                    <td style={{
                                        borderBottom: '1px solid silver',
                                        padding: '10px',
                                        verticalAlign: 'top',
                                        textAlign: 'left'
                                    }}
                                        dangerouslySetInnerHTML={{__html: item.content}}
                                    />
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <Stats/>
            </div>

            <div className="pagination-container mt-3">
                <div className="page-counter">Stron z wiadomościami: {totalPages}</div>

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

export default NewsContent;
