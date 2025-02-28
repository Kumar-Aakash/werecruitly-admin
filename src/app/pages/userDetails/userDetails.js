import React, { useState, useEffect, useRef } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams, useParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import classes from "./userDetails.module.css";
import EventBus from "../../common/eventBus";
import {
    getUser
} from "../../slices/administrator";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';



const UserDetails = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
    const { userDetails } = useSelector((state) => state.administrator);
    const { id } = useParams();


    useEffect(() => {
        if (isLoggedIn) {
            dispatch(getUser({ id: id }))
        }
    }, [isLoggedIn]);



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
                                <div className="row justify-content-md-center">
                                    <div className="col-lg-8">
                                        <div className="services-main services-style-1">
                                            <div className="services-inner">
                                                <h4 className="services-title">Details</h4>


                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </>)}
        </>
    )


}

export default UserDetails