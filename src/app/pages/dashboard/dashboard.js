import React, { useState, useEffect, useRef } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import classes from "./dashboard.module.css";
import EventBus from "../../common/eventBus";
import {
    dashboardSummary
} from "../../slices/administrator";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';



const Dashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
    const { summary } = useSelector((state) => state.administrator);


    useEffect(() => {
        if (isLoggedIn) {
            dispatch(dashboardSummary({}))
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
                                                <h4 className="services-title">Dashboard</h4>

                                                {
                                                    (summary) &&
                                                    (<>

                                                        <div className="row justify-content-md-center">

                                                            <div className="col">
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '18rem' }}>
                                                                    <div className="card-header">Subscriptions Last 30 Days</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.subscriptionsLast30Days}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col">
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '18rem' }}>
                                                                    <div className="card-header">Active Subscriptions</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.activeSubscriptions}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col">
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '18rem' }}>
                                                                    <div className="card-header">Expired Subscriptions</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.expiredSubscriptions}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <br></br>


                                                        <div className="row justify-content-center">

                                                            <div className="col-4" >
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '15rem' }}>
                                                                    <div className="card-header">Total Applicants</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.totalApplicants}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col-4">
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '15rem' }}>
                                                                    <div className="card-header">Active Applicants</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.activeApplicants}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                        </div>
                                                        <div className="row justify-content-center">

                                                            <div className="col-4">
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '15rem' }}>
                                                                    <div className="card-header">Total Recruiters</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.totalRecruiters}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="col-4">
                                                                <div className="card text-bg-primary mb-3" style={{ maxWidth: '15rem' }}>
                                                                    <div className="card-header">Active Recruiters</div>
                                                                    <div className="card-body">

                                                                        <p className="card-text">{summary?.activeRecruiters}</p>
                                                                    </div>
                                                                </div>
                                                            </div>

                                                        </div>

                                                    </>)
                                                }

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

export default Dashboard