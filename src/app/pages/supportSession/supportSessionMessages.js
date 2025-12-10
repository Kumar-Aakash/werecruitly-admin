import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { InfinitySpin } from 'react-loader-spinner';
import moment from 'moment';

import Header from "../../components/header/header";
import { getSupportSessionMessages } from "../../slices/administrator";

const SupportSessionMessages = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { sessionId } = useParams();
  const [loading, setLoading] = useState(false);
  const { sessionMessages } = useSelector((state) => state.administrator);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      await dispatch(getSupportSessionMessages({ sessionId }));
      setLoading(false);
    };

    if (sessionId) {
      fetch();
    }
  }, [dispatch, sessionId]);

  const messages = sessionMessages && Array.isArray(sessionMessages) ? sessionMessages : [];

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
            <section className="services-section section-bg-light">
              <div className="container" style={{ minHeight: '92vh' }}>
                <div className="row">
                  <div className="row justify-content-md-center">
                    <div className="col-lg-10">
                      <div className="services-main services-style-1">
                        <div className="services-inner" style={{ minHeight: '85vh' }}>
                          <div className="d-flex justify-content-between align-items-center mb-4">
                            <h4 className="services-title">Session #{sessionId} Messages</h4>
                            <button 
                              className="btn btn-secondary" 
                              onClick={() => navigate('/support-sessions')}
                            >
                              Back to Sessions
                            </button>
                          </div>

                          <div style={{ 
                            maxHeight: '70vh', 
                            overflowY: 'auto', 
                            padding: '20px', 
                            backgroundColor: '#f5f5f5',
                            borderRadius: '8px'
                          }}>
                            {messages && messages.length > 0 ? (
                              messages.map((message, index) => (
                                <div 
                                  key={message.id || index}
                                  style={{
                                    marginBottom: '15px',
                                    padding: '12px 15px',
                                    backgroundColor: message.senderType === 'guest' ? '#e3f2fd' : '#f3e5f5',
                                    borderLeft: `4px solid ${message.senderType === 'guest' ? '#2196f3' : '#9c27b0'}`,
                                    borderRadius: '4px',
                                    wordWrap: 'break-word'
                                  }}
                                >
                                  <div style={{ 
                                    fontSize: '0.85em', 
                                    fontWeight: 'bold', 
                                    color: message.senderType === 'guest' ? '#1976d2' : '#7b1fa2',
                                    marginBottom: '5px'
                                  }}>
                                    {message.senderType === 'guest' ? 'Guest' : 'Support'} • {moment(message.createdAt).format('Do MMM YYYY, h:mm A')}
                                  </div>
                                  <div style={{ 
                                    fontSize: '0.95em',
                                    color: '#333',
                                    whiteSpace: 'pre-wrap'
                                  }}>
                                    {message.message}
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div style={{ 
                                textAlign: 'center', 
                                padding: '40px 20px',
                                color: '#999'
                              }}>
                                <p>No messages in this session.</p>
                              </div>
                            )}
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

export default SupportSessionMessages;
