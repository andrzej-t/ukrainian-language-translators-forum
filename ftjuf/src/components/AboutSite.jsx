import React, {useEffect, useState} from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './AboutSite.css';


function AboutSite() {
    const [htmlContent, setHtmlContent] = useState('');

    useEffect(() => {
        const fetchContent = async () => {
            try {
                const response = await fetch("http://localhost:8080/api/v1/about?id=aboutSite", {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'text/html'
                    },
                    redirect: 'follow'
                });

                const text = await response.text();
                setHtmlContent(text);
            } catch (error) {
                console.error("Fetch error: ", error);
            }
        };

        fetchContent().catch((error) => {
            console.error("Error fetching content: ", error)
        });
    }, []);

    return (
        <div
            className="about-site-content"
            data-testid="about-site-content"
            dangerouslySetInnerHTML={{__html: htmlContent}}
        />
    );
}

export default AboutSite;
