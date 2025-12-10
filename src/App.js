import './App.css';
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { InfinitySpin } from 'react-loader-spinner';
import toast, { Toaster } from 'react-hot-toast';
import Moment from 'react-moment';
import { Notifications as PushNotifications } from 'react-push-notification';
import addNotification from 'react-push-notification';
import LoadingBar from 'react-top-loading-bar'
import { clearMessage, setMessage } from './app/slices/message';


import ProtectedRoute from './app/common/protectedRoute';


import Login from "./app/pages/login/login";
import Dashboard from './app/pages/dashboard/dashboard';
import Users from './app/pages/users/users';
import UserDetails from './app/pages/userDetails/userDetails';
import ContactUs from './app/pages/contactUs/contactUs';
import ChangePassword from './app/pages/changePassword/changePassword';
import PageNotFound from './app/pages/pageNotFound/pageNotFound';
import CreateSupport from './app/pages/supports/createSupport';
import SupportSession from './app/pages/supportSession/supportSession';
import SupportSessionMessages from './app/pages/supportSession/supportSessionMessages';


Moment.globalFormat = 'MMM D YYYY';

function App() {
  const dispatch = useDispatch();
  const { progress } = useSelector((state) => state.loader);
  const { message, type } = useSelector((state) => state.message);
  const { isLoggedIn, user: currentUser } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);


  useEffect(() => {

    if (message) {
      switch (type) {
        case 'error': toast.error(message);
          break;
        case 'success': toast.success(message);
          break;
      }
    }

    return () => {
      dispatch(clearMessage({}))
    }
  }, [message, type])


  function showNotification(title, subtitle, message) {
    return addNotification({
      title: title,
      subtitle: subtitle,
      message: message,
      theme: 'darkblue',
      duration: 15000, //optional, default: 5000,
      backgroundBottom: 'darkgreen',
      backgroundTop: 'green',
      native: true // when using native, your OS will handle theming.
    });

  }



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
            color="#4fa94d"
            ariaLabel="infinity-spin-loading"
          />
        </div>
      ) : (
        <div>
          <PushNotifications />
          <LoadingBar color='#0D6EFD' progress={progress} />
          <Toaster />
          <Router>
            <Routes>
              <Route path="*" element={<PageNotFound />} />
              <Route path="/not-found" element={<PageNotFound />} />

              {
                (!isLoggedIn) && (<>
                  <Route path="/login" element={<Login />} />
                </>)
              }

              <Route path="/" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>} />

              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>} />

              <Route path="/users/:role" element={
                <ProtectedRoute>
                  <Users />
                </ProtectedRoute>} />

              <Route path="/user/:id" element={
                <ProtectedRoute>
                  <UserDetails />
                </ProtectedRoute>} />

              <Route path="/enquiry" element={
                <ProtectedRoute>
                  <ContactUs />
                </ProtectedRoute>} />

              <Route path="/change-password" element={
                <ProtectedRoute>
                  <ChangePassword />
                </ProtectedRoute>} />

              <Route path="/create-support" element={
                <ProtectedRoute>
                  <CreateSupport />
                </ProtectedRoute>} />

              <Route path="/support-sessions" element={
                <ProtectedRoute>
                  <SupportSession />
                </ProtectedRoute>} />

              <Route path="/support-session/:sessionId" element={
                <ProtectedRoute>
                  <SupportSessionMessages />
                </ProtectedRoute>} />

            </Routes>
          </Router>

        </div>)}
    </>
  );
};
export default App;
