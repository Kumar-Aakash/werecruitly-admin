import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { InfinitySpin } from 'react-loader-spinner';
import DataTable from 'react-data-table-component';
import moment from 'moment';

import Header from "../../components/header/header";
import { getSupportSessions } from "../../slices/administrator";

const SupportSession = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { supportSessions } = useSelector((state) => state.administrator);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      await dispatch(getSupportSessions());
      setLoading(false);
    };

    fetch();
  }, [dispatch]);

  const items = supportSessions && Array.isArray(supportSessions) ? supportSessions : (supportSessions && supportSessions.items) ? supportSessions.items : [];

  const handleRowClick = (row) => {
    navigate(`/support-session/${row.id}`);
  };

  const columns = useMemo(() => [
    {
      name: 'Session ID',
      selector: row => row.id,
      sortable: true
    },
    {
      name: 'Support Username',
      selector: row => row.Support ? row.Support.username : '',
      sortable: true
    },
    {
      name: 'Support Name',
      selector: row => row.Support && row.Support.Profile ? `${row.Support.Profile.firstName} ${row.Support.Profile.lastName}` : '',
      sortable: true
    },
    {
      name: 'Guest Name',
      selector: row => row.guestName || '',
      sortable: true
    },
    {
      name: 'Guest Email',
      selector: row => row.guestEmail || '',
      sortable: true
    },
    {
      name: 'Status',
      selector: row => row.status,
      sortable: true
    },
    {
      name: 'Is Offline',
      selector: row => row.isOffline ? 'Yes' : 'No',
      sortable: true
    },
    {
      name: 'Created At',
      selector: row => row.createdAt ? moment(row.createdAt).format('Do MMM YYYY, h:mm:ss A') : '',
      sortable: true
    }
  ], []);

  return (
    <>
      {loading ? (
        <div style={{ width: "100px", margin: "auto" }}>
          <InfinitySpin visible={true} width="200" color="#0D6EFD" ariaLabel="infinity-spin-loading" />
        </div>
      ) : (
        <>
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
                            <h4 className="services-title">Support Sessions</h4>
                          </div>
                          <div className="dataTables_wrapper no-footer">
                            <br />
                            <br />
                            <br />
                            <div className="row">
                              <DataTable
                                title=""
                                columns={columns}
                                data={items}
                                progressPending={loading}
                                pagination
                                paginationPerPage={10}
                                onRowClicked={handleRowClick}
                                pointerOnHover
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
        </>
      )}
    </>
  );
};

export default SupportSession;
