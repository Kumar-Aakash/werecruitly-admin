import React, { useState } from "react";
import { Navigate, useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import classes from "./footer.module.css";

const Footer = () => {


  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-9">
              <div className="section-title section-title-light mb-0">
                <h3 className="main-title">Start Hiring Today!</h3>
                <div className="section-description">Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut </div>
              </div>
            </div>
            <div className="col-lg-3 text-lg-end mb-0 mt-4 mt-lg-0">
              <a className="btn btn-light btn-lg" href="#">Learn More</a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-main footer-widget-light">
        <div className="container">
          <div className="row">
            <div className="col">
              <div className="widget widget-links">
                <h4 className="widget-title">Quick Links</h4>
                <ul className="links-list">
                  <li><a href="#">News</a></li>
                  <li><a href="#">Agency</a></li>
                  <li><a href="#">Store</a></li>
                  <li><a href="#">Grid</a></li>
                </ul>
              </div>
            </div>
            <div className="w-100 d-block d-sm-none"></div>
            <div className="col">
              <div className="widget widget-links">
                <h4 className="widget-title">Information</h4>
                <ul className="links-list">
                  <li><a href="#">News</a></li>
                  <li><a href="#">Agency</a></li>
                  <li><a href="#">Store</a></li>
                  <li><a href="#">Grid</a></li>
                </ul>
              </div>
            </div>
            <div className="w-100 d-block d-lg-none"></div>
            <div className="col-lg-3 col-md-6">
              <div className="widget widget-contact-info pe-5">
                <h4 className="widget-title">Contact Us</h4>
                <ul className="links-list">
                  <li>4592 Reel Avenue Farmington, NM 87402</li>
                  <li><a href="#">contact@recruitly.com</a></li>
                </ul>
              </div>
              <div className="widget widget-social-info">
                <ul className="social-list social-light">
                  <li><a href="#"><i className="fa-brands fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fa-brands fa-x-twitter"></i></a></li>
                  <li><a href="#"><i className="fa-brands fa-instagram"></i></a></li>
                  <li><a href="#"><i className="fa-brands fa-dribbble"></i></a></li>
                </ul>
              </div>
            </div>
            <div className="col-lg-4 col-md-6">
              <div className="widget widget-newsletter">
                <h4 className="widget-title">Subscribe To Our Mailing List</h4>
                <form className="newsletter-form">
                  <div className="form-fields input-fields">
                    <input type="email" name="email" placeholder="Enter Your Email*" required="" />
                    <button type="submit" className="subscribe-btn"><i className="fa-solid fa-paper-plane"></i></button>
                  </div>
                  <div className="form-fields checkbox-fields">
                    <input type="checkbox" value="" className="form-check-input" />
                    <span>I've read and accept the Privacy Policy</span>
                  </div>
                </form>
              </div>
              <div className="copyright-text">Copyright ©2023 recruitly</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;