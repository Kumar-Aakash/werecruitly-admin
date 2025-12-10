
import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { InfinitySpin } from 'react-loader-spinner';
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import Header from "../../components/header/header";
import { createSupport, validateUsername, validateEmail, validatePhone } from "../../slices/administrator";
import { toast } from "react-toastify";


const validationSchema = Yup.object().shape({
    username: Yup.string().required("Username is required"),
    firstName: Yup.string()
        .matches(/^[A-Za-z ]*$/, "Enter a valid first name")
        .max(40)
        .required("First name is required"),
    lastName: Yup.string()
        .matches(/^[A-Za-z ]*$/, "Enter a valid last name")
        .max(40)
        .required("Last name is required"),
    email: Yup.string()
        .email("Invalid email")
        .matches(
            /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
            "Invalid email address"
        )
        .required("Email is required"),
    phone: Yup.string().matches(
            /^[\d-]+$/,
            "Invalid phone"
        )
        .required("Phone is required"),
    password: Yup.string()
        .matches(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{5,}$/, {
            message: "Min 5 chars, 1 uppercase, 1 lowercase, 1 number.",
        })
        .required("Password is required"),
});

const CreateSupport = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = React.useState(false);
    const [usernameTaken, setUsernameTaken] = React.useState(false);
    const [lastCheckedUsername, setLastCheckedUsername] = React.useState("");
    const [emailTaken, setEmailTaken] = React.useState(false);
    const [lastCheckedEmail, setLastCheckedEmail] = React.useState("");

    const initialValues = {
        username: "",
        email: "",
        password: "",
        firstName: "",
        lastName: "",
        phone: ""
    };

    const handleSubmit = async (values, { setSubmitting }) => {
        setLoading(true);
        try {
            await dispatch(
                createSupport({
                    supportData: {
                        username: values.username,
                        email: values.email,
                        password: values.password,
                        firstName: values.firstName,
                        lastName: values.lastName,
                        phone: values.phone,
                        smsConsent: false,
                        type: "support",
                        termsConditions: true,
                    },
                })
            ).unwrap();
            toast("Support User Added Successfully!");
            navigate("/users/4");
        } catch (error) {
            // error handled by redux
        }
        setLoading(false);
        setSubmitting(false);
    };

    return (
        <>
            {loading ? (
                <div style={{ width: "100px", margin: "auto" }}>
                    <InfinitySpin
                        visible={true}
                        width="200"
                        color="#0D6EFD"
                        ariaLabel="infinity-spin-loading"
                    />
                </div>
            ) : (
                <>
                    <Header />
                    <div className="site-content" style={{ minHeight: "100px" }}>
                        <section className="services-section section-bg-light">
                            <div className="container" style={{ minHeight: "92vh" }}>
                                <div className="row justify-content-md-center">
                                    <div className="col-lg-8">
                                        <div className="services-main services-style-1">
                                            <div className="services-inner" style={{ minHeight: "85vh" }}>
                                                <h4 className="services-title">Create Support User</h4>
                                                <Formik
                                                    initialValues={initialValues}
                                                    validationSchema={validationSchema}
                                                    onSubmit={handleSubmit}
                                                >
                                                    {({ isSubmitting, errors, touched, setFieldValue, values, setFieldTouched, setFieldError }) => (
                                                        <Form className="mt-4">
                                                            <div class="row">
                                                                <div className="mb-3 col">
                                                                    <label htmlFor="username" className="form-label">
                                                                        Username
                                                                    </label>
                                                                    <Field
                                                                        type="text"
                                                                        className="form-control"
                                                                        id="username"
                                                                        name="username"
                                                                        onChange={(e) => {
                                                                            setFieldValue('username', e.target.value);
                                                                            if (lastCheckedUsername && e.target.value !== lastCheckedUsername) {
                                                                            setUsernameTaken(false);
                                                                            setFieldError('username', '');
                                                                            }
                                                                        }}
                                                                        onBlur={async (e) => {
                                                                            const v = e.target.value && e.target.value.trim();
                                                                            if (v) {
                                                                            try {
                                                                                const res = await dispatch(validateUsername({ username: v })).unwrap();
                                                                                if (res && res.duplicate === true) {
                                                                                setUsernameTaken(true);
                                                                                setLastCheckedUsername(v);
                                                                                }
                                                                            } catch {}
                                                                            }
                                                                        }}
                                                                    />
                                                                    <ErrorMessage
                                                                        name="username"
                                                                        component="div"
                                                                        className="text-danger"
                                                                        style={{ fontSize: "0.9em" }}
                                                                    />
                                                                    {usernameTaken && (
                                                                        <div className="invalid-feedback d-block">Username already taken</div>
                                                                        )}
                                                                </div>
                                                                <div className="mb-3 col">
                                                                    <label htmlFor="password" className="form-label">
                                                                        Password
                                                                    </label>
                                                                    <Field
                                                                        type="password"
                                                                        className="form-control"
                                                                        id="password"
                                                                        name="password"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="password"
                                                                        component="div"
                                                                        className="text-danger"
                                                                        style={{ fontSize: "0.9em" }}
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div class="row">
                                                                <div className="mb-3 col">
                                                                    <label htmlFor="firstName" className="form-label">
                                                                        First Name
                                                                    </label>
                                                                    <Field
                                                                        type="text"
                                                                        className="form-control"
                                                                        id="firstName"
                                                                        name="firstName"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="firstName"
                                                                        component="div"
                                                                        className="text-danger"
                                                                        style={{ fontSize: "0.9em" }}
                                                                    />
                                                                </div>
                                                                <div className="mb-3 col">
                                                                    <label htmlFor="lastName" className="form-label">
                                                                        Last Name
                                                                    </label>
                                                                    <Field
                                                                        type="text"
                                                                        className="form-control"
                                                                        id="lastName"
                                                                        name="lastName"
                                                                    />
                                                                    <ErrorMessage
                                                                        name="lastName"
                                                                        component="div"
                                                                        className="text-danger"
                                                                        style={{ fontSize: "0.9em" }}
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div class="row">
                                                                
                                                                <div className="mb-3 col">
                                                                    <label htmlFor="email" className="form-label">
                                                                        Email
                                                                    </label>
                                                                    <Field
                                                                        type="email"
                                                                        className="form-control"
                                                                        id="email"
                                                                        name="email"
                                                                        onChange={(e) => {
                                                                            setFieldValue('email', e.target.value);
                                                                            if (lastCheckedEmail && e.target.value !== lastCheckedEmail) {
                                                                            setEmailTaken(false);
                                                                            setFieldError('email', '');
                                                                            }
                                                                        }}
                                                                        onBlur={async (e) => {
                                                                            setFieldTouched("email", true);
                                                                            const v = e.target.value && e.target.value.trim();
                                                                            if (v) {
                                                                            try {
                                                                                const res = await dispatch(validateEmail({ email: v })).unwrap();
                                                                                if (res && res.duplicate === true) {
                                                                                setEmailTaken(true);
                                                                                setLastCheckedEmail(v);
                                                                                }
                                                                            } catch {}
                                                                            }
                                                                        }}
                                                                    />
                                                                    <ErrorMessage
                                                                        name="email"
                                                                        component="div"
                                                                        className="text-danger"
                                                                        style={{ fontSize: "0.9em" }}
                                                                    />
                                                                    {emailTaken && (
                                                                        <div className="invalid-feedback d-block">Email already taken</div>
                                                                        )}
                                                                </div>
                                                                <div className="mb-3 col">
                                                                    <label htmlFor="phone" className="form-label">
                                                                        Phone
                                                                    </label>
                                                                    <Field
                                                                        type="phone"
                                                                        className="form-control"
                                                                        id="phone"
                                                                        name="phone"
                                                                        onBlur={async () => {
                                                                            setFieldTouched("phone", true);
                                                                            const v = values.phone && values.phone.trim();
                                                                            if (v) {
                                                                            try {
                                                                                const res = await dispatch(
                                                                                validatePhone({ phone: v })
                                                                                ).unwrap();
                                                                                if (res && res.duplicate === true) {
                                                                                setFieldError("phone", "Phone number already taken");
                                                                                }
                                                                            } catch {}
                                                                            }
                                                                        }}
                                                                    />
                                                                    <ErrorMessage
                                                                        name="phone"
                                                                        component="div"
                                                                        className="text-danger"
                                                                        style={{ fontSize: "0.9em" }}
                                                                    />
                                                                </div>
                                                            </div>
                                                            
                                                            <div className="d-flex justify-content-center gap-2">
                                                                <button
                                                                    type="submit"
                                                                    className="btn btn-primary"
                                                                    disabled={isSubmitting}
                                                                >
                                                                    {isSubmitting ? "Creating..." : "Create Support User"}
                                                                </button>
                                                            </div>
                                                        </Form>
                                                    )}
                                                </Formik>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </>
            )}
        </>
    );
};

export default CreateSupport;