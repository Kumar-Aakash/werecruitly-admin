import React, { useState } from "react";
import { Navigate, useNavigate, Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { InfinitySpin } from 'react-loader-spinner';
import classes from "./pageNotFound.module.css";


import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';


const PageNotFound = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);


    return (
        <>
            {loading ? (
                <div
                    style={{
                        width: "100px",
                        margin: "auto",
                    }}
                >
                    <InfinitySpin
                        visible={true}
                        width="200"
                        color="#0D6EFD"
                        ariaLabel="infinity-spin-loading"
                    />
                </div >
            ) : (<>
                <div className="site-content">
                    <h1 style={{ textAlign: 'center' }}>Page not found</h1>

                    <section className="journey-section section-ptb section-bg-light">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-4">
                                    <div className="section-title">
                                        <h2 className="main-title">Share <span>Your Journey</span>, Connect with Others</h2>
                                        <div className="section-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</div>
                                    </div>
                                    <div className="button-group">
                                        <Link className="btn btn-primary" to={'/'}>Explore</Link>
                                        <a className="btn btn-secondary" href="#">Contact</a>
                                    </div>
                                </div>
                                <div className="col-lg-8 mt-5 mt-lg-0">
                                    <div className="map-hotspot">
                                        <div className="map-bg-image"><img className="img-fluid" src="images/map-img.png" alt="Map" /></div>
                                        <div className="map-location location-1">
                                            <div className="map-img">
                                                <img className="img-fluid" src="images/map-location-1.jpg" alt="" />
                                                <div className="location-info">
                                                    <div className="title-info">
                                                        <h6 className="title">Canada</h6>
                                                        <div className="location-rating">
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                        </div>
                                                    </div>
                                                    <p className="mb-0"><small>Lorem ipsum dolor sit amet,</small></p>
                                                </div>
                                            </div>
                                            <span className="map-triger"><i className="fa-solid fa-location-dot"></i></span>
                                        </div>
                                        <div className="map-location location-2">
                                            <div className="map-img">
                                                <img className="img-fluid" src="images/map-location-2.jpg" alt="" />
                                                <div className="location-info">
                                                    <div className="title-info">
                                                        <h6 className="title">India</h6>
                                                        <div className="location-rating">
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                        </div>
                                                    </div>
                                                    <p className="mb-0"><small>Lorem ipsum dolor sit amet,</small></p>
                                                </div>
                                            </div>
                                            <span className="map-triger"><i className="fa-solid fa-location-dot"></i></span>
                                        </div>
                                        <div className="map-location location-3">
                                            <div className="map-img">
                                                <img className="img-fluid" src="images/map-location-3.jpg" alt="" />
                                                <div className="location-info">
                                                    <div className="title-info">
                                                        <h6 className="title">Brazil</h6>
                                                        <div className="location-rating">
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                            <i className="fa-solid fa-star"></i>
                                                        </div>
                                                    </div>
                                                    <p className="mb-0"><small>Lorem ipsum dolor sit amet,</small></p>
                                                </div>
                                            </div>
                                            <span className="map-triger"><i className="fa-solid fa-location-dot"></i></span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                <Footer />
            </>)}
        </>)
}



export default PageNotFound;