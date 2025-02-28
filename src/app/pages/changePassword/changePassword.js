import React, { useState, useEffect, useRef, useCallback } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import classes from "./changePassword.module.css";
import EventBus from "../../common/eventBus";
import {
    changePassword
} from "../../slices/administrator";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';
import Card from 'react-bootstrap/Card';


const ChangePassword = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);


    const handlePasswordChanged = useCallback((formValues) => {

        const { oldPassword, newPassword } = formValues;

        setLoading(true);

        dispatch(changePassword({ oldPassword: oldPassword, newPassword: newPassword }))

        setLoading(false)

    }, [])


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
                                                <h4 className="services-title">Change Password</h4>

                                                <Card>
                                                    <Card.Body>
                                                        <Card.Title>Change Password</Card.Title>
                                                        <Card.Subtitle className="mb-2 text-muted" style={{ fontSize: '0.7em' }}>Change your Account password</Card.Subtitle>
                                                        <Formik
                                                            initialValues={{
                                                                oldPassword: "",
                                                                newPassword: ""
                                                            }}
                                                            validationSchema={
                                                                Yup.object().shape({
                                                                    oldPassword: Yup.string().required("This field is required!"),
                                                                    newPassword: Yup.string().required("This field is required!"),
                                                                })
                                                            }
                                                            onSubmit={handlePasswordChanged} enableReinitialize>
                                                            {({ values, errors, touched, setFieldValue }) => (
                                                                <Form>
                                                                    <div style={{ margin: '10px' }}>
                                                                        <div className="row">
                                                                            <div className="col-md-6">
                                                                                <div className="form-group">
                                                                                    <label>Old Password</label>
                                                                                    <Field
                                                                                        name="oldPassword"
                                                                                        type="text"
                                                                                        className={
                                                                                            "form-control" +
                                                                                            (errors.oldPassword && touched.oldPassword ? " is-invalid" : "")
                                                                                        }
                                                                                    />
                                                                                    <ErrorMessage
                                                                                        name="oldPassword"
                                                                                        component="div"
                                                                                        className="invalid-feedback"
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-md-6">
                                                                                <div className="form-group">
                                                                                    <label>New Password</label>
                                                                                    <Field
                                                                                        name="newPassword"
                                                                                        type="text"
                                                                                        className={
                                                                                            "form-control" +
                                                                                            (errors.newPassword && touched.newPassword ? " is-invalid" : "")
                                                                                        }
                                                                                    />
                                                                                    <ErrorMessage
                                                                                        name="newPassword"
                                                                                        component="div"
                                                                                        className="invalid-feedback"
                                                                                    />
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <br></br>
                                                                    </div>
                                                                    <br></br>
                                                                    <div className="row">
                                                                        <div className="col-md-3">
                                                                            <div className="form-group">
                                                                                <button
                                                                                    type="submit"
                                                                                    className="btn btn-primary btn-md">
                                                                                    <span>Change</span>
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </Form>
                                                            )}
                                                        </Formik>
                                                    </Card.Body>
                                                </Card>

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

export default ChangePassword