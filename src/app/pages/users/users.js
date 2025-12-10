import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Navigate, useNavigate, Link, useLocation, useSearchParams, useParams } from "react-router-dom";
import { useDispatch, useSelector, connect } from "react-redux";
import classes from "./users.module.css";
import EventBus from "../../common/eventBus";
import {
    getUserList
} from "../../slices/administrator";
import { InfinitySpin } from 'react-loader-spinner';
import Header from '../../components/header/header';
import DataTable from "react-data-table-component";
import moment from "moment";

const Users = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const { role } = useParams();
    const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
    const { users } = useSelector((state) => state.administrator);


    useEffect(() => {
        if (isLoggedIn) {
            dispatch(getUserList({ role, term: '', page: 1, pageSize: 10 }))
        }
    }, [isLoggedIn, role]);


    const removeItem = (array, item) => {
        const newArray = array.slice();
        newArray.splice(newArray.findIndex(a => a === item), 1);

        return newArray;
    };

    const fetchUsers = async (page, size = 10) => {
        setLoading(true);
        dispatch(getUserList({ role, term: '', page: page, pageSize: size }));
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
        [users.page, users.pageSize, users.total]
    );

    const handleEdit = useCallback(
        row => async () => {
            navigate(`/user/${row.id}`);
        }, []
    )
    console.log('role', role);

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
                cell: (row) => (<Link to={`/user/${row.id}`} >{row.username}</Link>),
                ignoreRowClick: true,
            },
            {
                name: "Email",
                selector: row => row.email,
                sortable: true
            },
            {
                name: "Subscription Status",
                selector: row => row.SubscriptionsUser ? row.SubscriptionsUser.map((item) => item.status) || "" : "",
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
    const headerTitle = role == 2 ? "Candidates" : ( role == 3 ? "Recruiters" : ( role == 4 ? "Supports" : "Users"));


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
                                                <div className="d-flex justify-content-between">
                                                    <h4 className="services-title">{headerTitle}</h4>
                                                    {role === '4' && (
                                                        <>
                                                            <button className="btn btn-primary" style={{ marginLeft: 'auto' }} onClick={() => navigate(`/create-support`)}>Create {headerTitle.slice(0, -1)}</button>
                                                            <button className="btn btn-primary" style={{ marginLeft: '10px' }} onClick={() => navigate(`/support-sessions`)}>All Sessions</button>
                                                        </>
                                                    )
                                                    }
                                                    
                                                </div>
                                                
                                                <div className="dataTables_wrapper no-footer">
                                                    <br></br>
                                                    <br></br>
                                                    <br></br>
                                                    <div className="row">
                                                        <DataTable
                                                            title=""
                                                            columns={columns}
                                                            data={users.items}
                                                            progressPending={loading}
                                                            pagination
                                                            paginationServer
                                                            paginationTotalRows={users.total}
                                                            paginationDefaultPage={users.page}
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

export default Users