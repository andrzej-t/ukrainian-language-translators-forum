import React, {useEffect, useState} from "react";
import "./Stats.css"


function Stats() {
    const [htmlContent, setHtmlContent] = useState("");

    useEffect(() => {
        fetch("http://localhost:8080/api/v1/stat", {
            method: 'GET',
            headers: {
                'Content-Type': 'text/html'
            }
        })
            .then(res => res.text())
            .then(text => {
                setHtmlContent(text);
            })
            .catch(err => {
                console.error("Błąd podczas pobierania HTML:", err);
            });
    }, []);

    return (
        <div className="statistics-div hidden-sm hidden-xs" id="hiddenslider">
            <div
                className="stat-table-container"
                dangerouslySetInnerHTML={{__html: htmlContent}}
            />
        </div>
    );
}

export default Stats;
