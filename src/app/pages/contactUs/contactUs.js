import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import classes from "./ContactUs.module.css";
import EventBus from "../../common/eventBus";
import {
    getContactUsMessages
} from "../../slices/administrator";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';
import DataTable from "react-data-table-component";
import moment from "moment";

const ContactUs = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
    const { contactUsMessage } = useSelector((state) => state.administrator);


    useEffect(() => {
        if (isLoggedIn) {
            dispatch(getContactUsMessages({ term: '', page: 1, pageSize: 10 }))
        }
    }, [isLoggedIn]);


    const removeItem = (array, item) => {
        const newArray = array.slice();
        newArray.splice(newArray.findIndex(a => a === item), 1);

        return newArray;
    };

    const fetchUsers = async (page, size = 10) => {
        setLoading(true);
        dispatch(getContactUsMessages({ term: '', page: page, pageSize: size }));
        setLoading(false);
    };

    const handlePageChange = page => {
        fetchUsers(page);
    };

    const handlePerRowsChange = async (newPerPage, page) => {
        fetchUsers(page, newPerPage);
    };

    const handleDelete = useCallback(
        row => async () => {

        },
        [contactUsMessage.page, contactUsMessage.pageSize, contactUsMessage.total]
    );

    const handleEdit = useCallback(
        row => async () => {
            navigate(`/user/${row.id}`);
        }, []
    )

    const columns = useMemo(
        () => [
            {
                name: "Name",
                selector: row => row.name,
                sortable: true
            },
            {
                name: "Email",
                selector: row => row.email,
                sortable: true
            },
            {
                name: "Message",
                selector: row => row.message,
                sortable: true
            },
            {
                name: "Created Date",
                selector: row => row.createdAt ? moment(row.createdAt).format("dddd, Do MMM YYYY, h:mm:ss A") : "",
                sortable: true
            }

        ],
        [handleDelete, handleEdit]
    );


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
                                    <div className="col-lg-12">
                                        <div className="services-main services-style-1">
                                            <div className="services-inner" style={{ minHeight: '85vh' }}>
                                                <h4 className="services-title">Contact Us Messages</h4>
                                                <div className="dataTables_wrapper no-footer">
                                                    <br></br>
                                                    <br></br>
                                                    <br></br>
                                                    <div className="row">
                                                        <DataTable
                                                            title=""
                                                            columns={columns}
                                                            data={contactUsMessage.items}
                                                            progressPending={loading}
                                                            pagination
                                                            paginationServer
                                                            paginationTotalRows={contactUsMessage.total}
                                                            paginationDefaultPage={contactUsMessage.page}
                                                            onChangeRowsPerPage={handlePerRowsChange}
                                                            onChangePage={handlePageChange}
                                                            selectableRows
                                                            onSelectedRowsChange={({ selectedRows }) => console.log(selectedRows)}
                                                        />
                                                    </div>
                                                </div>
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

export default ContactUs