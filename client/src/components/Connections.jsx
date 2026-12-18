import { useState } from "react";
import universities from "../data/universities";
import "./Connections.css";

function Connections() {

    const [selectedVideo, setSelectedVideo] = useState(null);

    return (
        <>
            <section className="connections">

                <h2>Our Connections</h2>

                <p className="connections-subtitle">
                    Explore our partner universities through their official campus tours.
                </p>

                <div className="connections-grid">

                    {universities.map((uni) => (

                        <div
                            key={uni.id}
                            className="connection-card"
                            onClick={() => setSelectedVideo(uni)}
                        >

                            <div className="thumbnail-container">

                                <img
                                    src={`https://img.youtube.com/vi/${uni.videoId}/maxresdefault.jpg`}
                                    alt={uni.name}
                                />

                                <div className="play-overlay">
                                    ▶
                                </div>

                            </div>

                            <div className="card-content">

                                <h3>{uni.name}</h3>

                                <p>{uni.description}</p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {selectedVideo && (

                <div
                    className="video-modal"
                    onClick={() => setSelectedVideo(null)}
                >

                    <div
                        className="video-content"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <button
                            className="close-btn"
                            onClick={() => setSelectedVideo(null)}
                        >
                            ✕
                        </button>

                        <iframe
                            src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1`}
                            title={selectedVideo.name}
                            width="100%"
                            height="500"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>

                        <a
                            href={selectedVideo.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="youtube-link"
                        >
                            Open on YouTube ↗
                        </a>

                    </div>

                </div>

            )}
        </>
    );
}

export default Connections;