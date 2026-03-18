'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';

const photoGallery = [
    { src: "/school event/1.webp", alt: "School Event" },
    { src: "/school event/2.webp", alt: "School Event" },
    { src: "/school event/3.webp", alt: "School Event" },
    { src: "/school event/4.webp", alt: "School Event" },
    { src: "/school event/5.webp", alt: "School Event" },
    { src: "/school event/6.webp", alt: "School Event" },
    { src: "/school event/7.webp", alt: "School Event" },
    { src: "/school event/8.webp", alt: "School Event" },
    { src: "/school event/9.webp", alt: "School Event" },
    { src: "/school event/10.webp", alt: "School Event" },
    { src: "/school event/11.webp", alt: "School Event" },
    { src: "/school event/12.webp", alt: "School Event" },
    { src: "/school event/13.webp", alt: "School Event" },
    { src: "/school event/14.webp", alt: "School Event" },
    { src: "/school event/15.webp", alt: "School Event" },
    { src: "/school event/16.webp", alt: "School Event" },
    { src: "/school event/17.webp", alt: "School Event" },
    { src: "/school event/19.webp", alt: "School Event" },
    { src: "/school event/20.webp", alt: "School Event" },
    { src: "/School images/ikeu inag2.webp", alt: "Inauguration" },
    { src: "/School images/ikeu inag3.webp", alt: "Inauguration" },
    { src: "/School images/ikeu inag5.webp", alt: "Inauguration" },
    { src: "/School images/ikeu ing.webp", alt: "Resource" },
    { src: "/School images/ikeu s1.webp", alt: "Student Life" },
    { src: "/School images/ikeu2.webp", alt: "Campus Life" },
];

const videoPlaylist = [
    { src: "/videos/1.MP4", poster: "/School images/ikeu inag4.JPG" },
    { src: "/videos/2.MP4" },
    { src: "/videos/3.MP4" },
    { src: "/videos/4.MP4" },
    { src: "/videos/5.MP4" },
    { src: "/videos/6.MP4" },
    { src: "/videos/7.MP4" },
    { src: "/videos/8.MP4" },
    { src: "/videos/9.MP4" },
    { src: "/videos/10.MP4" },
    { src: "/videos/11.MP4" },
    { src: "/videos/12.MP4" },
    { src: "/videos/13.MP4" },
    { src: "/videos/14.MP4" },
    { src: "/videos/15.MP4" },
    { src: "/videos/16.MP4" },
    { src: "/videos/17.MP4" },
    { src: "/videos/18.MP4" },
    { src: "/videos/19.MP4" },
    { src: "/videos/20.MP4" },
];

export default function Gallery() {
    const [activeTab, setActiveTab] = useState('photo-gallery');
    const [lightboxImg, setLightboxImg] = useState(null);
    const [currentVideo, setCurrentVideo] = useState(videoPlaylist[0].src);
    const videoRef = useRef(null);

    const handleVideoSelect = (src) => {
        setCurrentVideo(src);
        if (videoRef.current) {
            videoRef.current.load();
            videoRef.current.play();
            videoRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    return (
        <>
            <div
                className="page-hero"
                style={{ background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/School images/ikeu inag4.JPG') center/cover no-repeat" }}
            >
                <div className="container" data-aos="fade-up">
                    <h1>Gallery</h1>
                    <div className="breadcrumb">
                        <Link href="/">Home</Link>
                        <span>/</span>
                        <span>Gallery</span>
                    </div>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="gallery-tabs" data-aos="fade-up">
                        <div
                            className={`gallery-tab-btn ${activeTab === 'photo-gallery' ? 'active' : ''}`}
                            onClick={() => setActiveTab('photo-gallery')}
                        >
                            Photos
                        </div>
                        <div
                            className={`gallery-tab-btn ${activeTab === 'video-gallery' ? 'active' : ''}`}
                            onClick={() => setActiveTab('video-gallery')}
                        >
                            Videos
                        </div>
                    </div>

                    {/* PHOTO GALLERY */}
                    {activeTab === 'photo-gallery' && (
                        <div id="photo-gallery" className="gallery-content active">
                            <div className="photo-grid" data-aos="fade-up">
                                {photoGallery.map((item, index) => (
                                    <div
                                        key={index}
                                        className="photo-item"
                                        onClick={() => setLightboxImg(item.src)}
                                    >
                                        <img src={item.src} alt={item.alt} loading="lazy" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* VIDEO GALLERY */}
                    {activeTab === 'video-gallery' && (
                        <div id="video-gallery" className="gallery-content active">
                            <div className="video-player-container" data-aos="fade-up">
                                <div className="main-video-wrap">
                                    <video ref={videoRef} controls poster="/School images/ikeu inag4.JPG">
                                        <source src={currentVideo} type="video/mp4" />
                                    </video>
                                </div>

                                <div className="section-label center">Video Playlist</div>
                                <div className="video-playlist">
                                    {videoPlaylist.map((video, index) => (
                                        <div
                                            key={index}
                                            className={`playlist-item ${currentVideo === video.src ? 'active' : ''}`}
                                            onClick={() => handleVideoSelect(video.src)}
                                        >
                                            <video muted>
                                                <source src={video.src} type="video/mp4" />
                                            </video>
                                            <div className="play-btn-mini">▶</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Lightbox Modal */}
            {lightboxImg && (
                <div className="lightbox-modal active" onClick={() => setLightboxImg(null)}>
                    <span className="lightbox-close" onClick={() => setLightboxImg(null)}>&times;</span>
                    <div className="lightbox-content">
                        <img src={lightboxImg} alt="Lightbox Image" />
                    </div>
                </div>
            )}
        </>
    );
}
