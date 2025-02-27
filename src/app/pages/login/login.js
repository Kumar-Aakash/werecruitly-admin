import React, { useState, useEffect, useCallback } from "react";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate, Link, useLocation } from "react-router-dom";
import { InfinitySpin } from 'react-loader-spinner';
import classes from "./login.module.css";
import { login } from "../../slices/auth";
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';

const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);

    const handleLogin = useCallback(async (formValue) => {

        const { username, password } = formValue;
        setLoading(true);
        dispatch(login({ username, password }))
            .unwrap()
            .then((originalPromiseResult) => {

                const returnUrl = new URLSearchParams(location.search).get("returnUrl");
                if (returnUrl) {
                    navigate(decodeURIComponent(returnUrl))
                } else {
                    navigate(`/`);
                }
            }).catch((error) => {

            }).finally(() => { setLoading(false); });

    }, []);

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

                <div className="website-form-pages login-page">
                    <div className={`website-info ${classes[`login-left-Side`]}`}>
                        <div className="info-inner text-center">

                            <div className="about-info">
                                <div className="about-text">
                                    <h3 className="large-text">Recruitly</h3></div>
                                <div className="about-image">
                                    <img className="img-fluid rounded-3" src="images/about-img.jpg" alt="About Image" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="website-form">
                        <div className="form-wrapper">
                            <button className="icon-button  mb-5" onClick={() => navigate('/')} ><i className="fa fa-arrow-left"></i></button>
                            <h2 className="main-title text-center mb-5">Login</h2>
                            <Formik
                                initialValues={{
                                    username: "",
                                    password: "",
                                }}
                                validationSchema={Yup.object().shape({
                                    username: Yup.string().required("This field is required!"),
                                    password: Yup.string().required("This field is required!"),
                                })}
                                onSubmit={handleLogin}
                            >
                                {({ errors, touched }) => (
                                    <Form className="get-in-touch-form form-style-flat">
                                        <div className="mb-4 input-fields">
                                            <i className="fa-regular fa-user"></i>
                                            <Field
                                                name="username"
                                                type="text"
                                                placeholder="Enter Your Username"
                                                className={
                                                    "form-control" +
                                                    (errors.username && touched.username ? " is-invalid" : "")
                                                }
                                            />
                                            <ErrorMessage
                                                name="username"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>

                                        <div className="mb-4 input-fields">
                                            <i className="fa-solid fa-lock"></i>
                                            <Field
                                                name="password"
                                                type="password"
                                                placeholder="Enter Your Password"
                                                className={
                                                    "form-control" +
                                                    (errors.password && touched.password ? " is-invalid" : "")
                                                }
                                            />
                                            <ErrorMessage
                                                name="password"
                                                component="div"
                                                className="invalid-feedback"
                                            />
                                        </div>
                                        <br></br>
                                        <div className="d-grid gap-2">
                                            <button
                                                type="submit"
                                                className="btn btn-primary btn-lg"
                                                disabled={loading}
                                            >
                                                {loading && (
                                                    <span className="spinner-border spinner-border-sm"></span>
                                                )}
                                                <span>Sign In</span>
                                            </button>
                                            <Link to={"/forgot-password"} className="nav-link w-25" style={{ marginLeft: 'auto' }}>
                                                Lost password?
                                            </Link>
                                        </div>
                                        <p><i className="fa fa-lock" aria-hidden="true"></i> Secured Server</p>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    </div>
                </div>
            </>)
            }
        </>)

}


export default Login;