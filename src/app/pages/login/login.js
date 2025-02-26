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
                    const roles = originalPromiseResult.user.user.role;

                    if (roles && roles.filter(role => role.includes('recruiter')).length > 0) {

                        navigate("/search")
                    } else if (roles && roles.filter(role => role.includes('applicant')).length > 0) {

                        navigate(`/invites`);

                    } else {
                        navigate(`/`);
                    }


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
                        <div className="about-info">
                            <div className="about-text"><h3 className="large-text">Recruitly</h3></div>
                            <div className="row">
                                <div className="col">
                                    <Card style={{ width: '18rem' }}>
                                        <Card.Img variant="top" src="/images/applicant.png" />
                                        <Card.Body>
                                            <Card.Title>Candidate</Card.Title>
                                            <Card.Text>
                                                Applying for jobs can be exhausting. Recruitly works by presenting your profile to recruiter from your answers to pre Screening questions.
                                                As you progress and acquire new skills you can change your screening answers to targert more job and field of interests.
                                            </Card.Text>
                                            <Link className="btn btn-primary btn-md" style={{ margin: '0 auto', display: 'block' }} to="/applicant">SignUp<i className="fa-solid fa-chevron-right"></i></Link>
                                        </Card.Body>
                                        <ListGroup className="list-group-flush">
                                            <ListGroup.Item>Easy Signup Process</ListGroup.Item>
                                            <ListGroup.Item>Resume Upload</ListGroup.Item>
                                            <ListGroup.Item>Easy apply with pre screening questions</ListGroup.Item>
                                            <ListGroup.Item>Public Profile</ListGroup.Item>
                                        </ListGroup>
                                    </Card>
                                </div>
                                <div className="col">
                                    <Card style={{ width: '18rem' }}>
                                        <Card.Img variant="top" src="/images/recruiter.png" />
                                        <Card.Body>
                                            <Card.Title>Recruiter</Card.Title>
                                            <Card.Text>
                                                Looking for qualified candidates for a job requires going through many processes of hiring.
                                                Recruitly works by presenting you candidates based upon your specific criteria. With our questionnaire
                                                we narrow down candidates to best possible choice of candidates you are Looking for.
                                            </Card.Text>
                                            <Link className="btn btn-primary btn-md" style={{ margin: '0 auto', display: 'block' }} to="/recruiter">SignUp<i className="fa-solid fa-chevron-right"></i></Link>
                                        </Card.Body>
                                        <ListGroup className="list-group-flush">
                                            <ListGroup.Item>Easy Signup Process</ListGroup.Item>
                                            <ListGroup.Item>Questionnaire to know what you're looking for.</ListGroup.Item>
                                            <ListGroup.Item>Message candidates</ListGroup.Item>
                                            <ListGroup.Item>Offering job</ListGroup.Item>
                                        </ListGroup>
                                    </Card>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="website-form">
                        <div className="form-wrapper">
                            <button className="icon-button  mb-5" onClick={()=>navigate('/')} ><i className="fa fa-arrow-left"></i></button>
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