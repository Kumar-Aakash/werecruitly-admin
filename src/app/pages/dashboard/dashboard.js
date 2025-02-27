import React, { useState, useEffect, useRef } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import classes from "./dashboard.module.css";
import EventBus from "../../common/eventBus";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';



const Dashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);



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
                </div>
            ) : (<>
                <Header />
                <div className="site-content" style={{ minHeight: "100px" }}>

                    <section className="services-section  section-bg-light">
                        <div className="container" style={{ minHeight: '92vh' }}>
                            <div className="row">

                            </div>
                        </div>
                    </section>
                </div>
            </>)}
        </>
    )


}

export default Dashboard