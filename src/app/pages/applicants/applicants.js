import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import classes from "./applicants.module.css";
import EventBus from "../../common/eventBus";
import {
    getApplicants
} from "../../slices/administrator";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';
import DataTable from "react-data-table-component";


const Applicants = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
    const { applicants } = useSelector((state) => state.administrator);


    useEffect(() => {
        if (isLoggedIn) {
            dispatch(getApplicants({ term: '', page: 1, pageSize: 10 }))
        }
    }, [isLoggedIn]);


    const removeItem = (array, item) => {
        const newArray = array.slice();
        newArray.splice(newArray.findIndex(a => a === item), 1);

        return newArray;
    };

    const fetchUsers = async (page, size = 10) => {
        setLoading(true);
        dispatch(getApplicants({ term: '', page: page, pageSize: size }));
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
        [applicants.page, applicants.pageSize, applicants.total]
    );

    const handleEdit = useCallback(
        row => async () => {
            navigate(`/users/${row.id}`);
        }, []
    )

    const columns = useMemo(
        () => [
            {
                name: "First Name",
                selector: row => row.Profile.firstName,
                sortable: true
            },
            {
                name: "Last Name",
                selector: row => row.Profile.lastName,
                sortable: true
            },
            {
                name: "Username",
                cell: (row) => (<Link to={`/users/${row.id}`} >{row.username}</Link>),
                ignoreRowClick: true,
            },
            {
                name: "Email",
                selector: row => row.email,
                sortable: true
            },
            {
                name: "Subscription Status",
                selector: row => row.SubscriptionsUser.map((item) => item.status) || "",
                sortable: true
            },
            {
                name: "Active",
                cell: row => row.status == 1 ? <span className="label label-sm label-success"> Yes </span> : <span className="label label-sm label-success"> No </span>
            },
            {
                name: "Created Date",
                selector: row => row.createdAt,
                sortable: true
            },
            {
                cell: row => <button onClick={handleEdit(row)} className="btn btn-sm blue"><i className="fa fa-edit"></i></button>
            },
            {
                cell: row => <button onClick={handleDelete(row)} className="btn btn-sm red"><i className="fa fa-trash-o" aria-hidden="true"></i></button>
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
                                                <h4 className="services-title">Candidates</h4>
                                                <div className="dataTables_wrapper no-footer">
                                                    <br></br>
                                                    <br></br>
                                                    <br></br>
                                                    <div className="row">
                                                        <DataTable
                                                            title=""
                                                            columns={columns}
                                                            data={applicants.items}
                                                            progressPending={loading}
                                                            pagination
                                                            paginationServer
                                                            paginationTotalRows={applicants.total}
                                                            paginationDefaultPage={applicants.page}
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

export default Applicants