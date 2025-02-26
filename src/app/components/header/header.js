import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Navigate, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import classes from "./header.module.css";
import EventBus from "../../common/eventBus";
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Popover from 'react-bootstrap/Popover';
import { logout } from "../../slices/auth";
import {
    mySubscription
} from '../../slices/subscription';



const Header = () => {
    const dispatch = useDispatch();
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
    const { subscription } = useSelector((state) => state.subscription);

    useEffect(() => {
        if (isLoggedIn) {
            dispatch(mySubscription({ userId: currentUser.user.id }))
        }
    }, [isLoggedIn]);

    const logOut = useCallback(() => {
        dispatch(logout())
            .unwrap()
            .then((originalPromiseResult) => {
                window.location.reload();
            })
            .catch((rejectedValueOrSerializedError) => {
            })

    }, [dispatch]);




    return (
        <header id="site-header" className="site-header">
            <div className="header-inner">
                <div className={isLoggedIn ? 'container' : ''}>
                    <nav className="navbar navbar-expand-lg" aria-label="Offcanvas navbar large" style={isLoggedIn ? {} : { paddingLeft: '100px' }}>
                        <div className="site-logo"><Link to={'/'}><img src="images/logo.png" alt="Recruitly Logo" /></Link></div>
                        <div className="site-menu">
                            <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasMenu" aria-controls="offcanvasMenu" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                            <div className="offcanvas offcanvas-end text-bg-dark" tabIndex="-1" id="offcanvasMenu" aria-labelledby="offcanvasMenuLabel">
                                <div className="offcanvas-header">
                                    <h5 className="offcanvas-title" id="offcanvasMenuLabel"><a className="site-logo" href="index.html"><img src="images/logo-white.png" alt="Recruitly Logo" /></a></h5>
                                    <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                                </div>
                                <div className="offcanvas-body">
                                    {
                                        (!isLoggedIn) && (
                                            <ul className="navbar-nav justify-content-end flex-grow-1">
                                                <li className="nav-item"><Link className="nav-link" to={'/'}>Home</Link></li>
                                                <li className="nav-item"><Link className="nav-link" to={'/about-us'}>About Us</Link></li>
                                                <li className="nav-item"><Link className="nav-link" onClick={() => { window.location = "/about-us#contactUs" }}>Contact Us</Link></li>
                                                <li className="nav-item"><Link className="nav-link" to={'/faq'}>FAQ</Link></li>
                                            </ul>
                                        )
                                    }

                                    {
                                        (isLoggedIn)
                                        && (currentUser.user.role.includes('recruiter'))
                                        && (
                                            <ul className="navbar-nav justify-content-end flex-grow-1">
                                                <li className="nav-item"><Link className="nav-link btn btn-outline-light" to={'/search'}>Hire</Link></li>
                                                <li className="nav-item"><Link className="nav-link" to={'/messages'}>Messages</Link></li>
                                                <li className="nav-item"><Link className="nav-link" to={'/favorites'}>Favorites</Link></li>
                                            </ul>
                                        )

                                    }

                                    {
                                        (isLoggedIn)
                                        && (currentUser.user.role.includes('applicant'))
                                        && (<ul className="navbar-nav justify-content-end flex-grow-1">
                                            <li className="nav-item"><Link className="nav-link" to={`/${currentUser.user.uniqueLink}`}>Home</Link></li>
                                            <li className="nav-item"><Link className="nav-link" to={'/messages'}>Messages</Link></li>
                                            <li className="nav-item"><Link className="nav-link" to={'/invites'}>Invites</Link></li>
                                        </ul>)
                                    }

                                </div>
                            </div>
                        </div>
                        {
                            (!isLoggedIn) && (<div className="site-action d-none d-md-block">
                                <div className="d-grid gap-2 d-md-block">
                                    <Link className='btn btn-link' to={'/login'}> Sign In</Link>
                                    <Link className='btn btn-primary' to={'/login'}> Sign Up</Link>
                                </div>
                            </div>)
                        }

                        {
                            (isLoggedIn) && (<div className="site-action d-none d-md-block">
                                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                    <li className="nav-item dropdown">
                                        <a className="nav-link" href="#">
                                            <i className="fa fa-bell" aria-hidden="true" style={{ lineHeight: '38px', fontSize: 'large' }}></i>
                                        </a>
                                    </li>
                                    <li className="nav-item dropdown">
                                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                            <img src={currentUser?.user?.photo} width="40" height="40" className="rounded-circle" style={{ border: '3px solid 	#D3D3D3' }} />
                                            &nbsp;{currentUser?.user?.username}
                                        </a>
                                        <ul className="dropdown-menu">
                                            <li><Link reloadDocument  className="dropdown-item" to={`/${currentUser.user.uniqueLink}`}>Profile</Link></li>
                                            <li><Link className="dropdown-item" to={`/account`}>Account & Settings</Link></li>
                                            <li><Link className="dropdown-item" to={`/subscription`}>Subscription</Link></li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li><a className="dropdown-item" href="#" onClick={logOut}>Sign Out</a></li>
                                        </ul>
                                    </li>
                                </ul>
                            </div>)
                        }
                    </nav>
                </div>
            </div>
        </header>
    );
}

export default Header;