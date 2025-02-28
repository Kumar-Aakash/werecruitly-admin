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
            setLoading(true)
            dispatch(getUser({ id: id }));
            setLoading(false)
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
                                <div className="col-lg-4">
                                    <div className="services-main services-style-1">
                                        <div className="services-inner">
                                            <h4 className="services-title"></h4>

                                            {
                                                (userDetails) && (userDetails.user) && (userDetails.user.role.includes('applicant')) && (userDetails.questionnaire) && userDetails.questionnaire.map((item, index) => <>

                                                    {
                                                        <div className="row" key={index} style={{ marginBottom: '20px' }}>
                                                            <div className="col">
                                                                <div className="card" >
                                                                    <div className="card-body" >
                                                                        <h3 className="display-6" style={{ fontSize: 'x-large' }}>{item.heading || ""}</h3>
                                                                        <hr />
                                                                        {
                                                                            (item.fields) && item.fields.map((field, fieldIndex) => <>
                                                                                <dl key={fieldIndex}>
                                                                                    <dt className="col" style={{ fontSize: '0.9rem' }}>{field.label}</dt>
                                                                                    <dd className="col" style={{ fontSize: '0.9rem' }}>{field.value}</dd>
                                                                                </dl>
                                                                            </>)
                                                                        }
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    }
                                                </>)
                                            }

                                            {
                                                (userDetails) && (userDetails.user) && (userDetails.user.role.includes('recruiter')) && (userDetails.questionnaire) && userDetails.questionnaire.map((item, index) => <>

                                                    {
                                                        <dl className="row" key={index}>
                                                            <dt className="col-sm-4" style={{ fontSize: '0.9rem' }}>{item.label}</dt>
                                                            <dd className="col-sm-8" style={{ fontSize: '0.9rem' }}>{item.value}</dd>
                                                        </dl>
                                                    }
                                                </>)
                                            }
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-8">
                                    <div className="row">
                                        <div className="services-main services-style-1" >
                                            {
                                                (userDetails) && (userDetails.user)
                                                && (<>
                                                    <div className={`${classes['banner']} services-inner`} style={{ backgroundImage: `url('${userDetails.user.banner}')` }}>

                                                        <div style={{ margin: '75px 0 0 0', float: 'left' }}>
                                                            <img src={userDetails.user.photo} width="150" height="150" className="rounded-circle" style={{ border: '3px solid 	#D3D3D3' }} />
                                                        </div>


                                                        <div style={{ marginTop: '240px' }}>
                                                            <h4 className="services-title">{userDetails.user?.name || ""} <br></br> </h4><h4 className="display-6 text-muted" style={{ fontSize: '1.2rem' }}>{userDetails.user.Profile?.title || ""}</h4><h1 className="display-6 text-muted">{userDetails.user?.Profile?.headline || ""}</h1>
                                                            <div className="services-description">
                                                            </div>
                                                        </div>


                                                    </div>

                                                </>
                                                )}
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