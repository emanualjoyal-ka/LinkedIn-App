

//Not used
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { axiosPrivate } from "../api/axios";


export const ProtectedRoute = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true); // waiting for backend
  const [isLoggedIn, setIsLoggedIn] = useState(false); // user auth status

  useEffect(() => {
    // Check if user is logged in by calling backend
    const checkLogin = async () => {
      try {
        await axiosPrivate.get("/auth/check"); 
        // If success, cookies are valid → user is logged in
        setIsLoggedIn(true);
      } catch (err) {
        // If error (401, token expired) → user not logged in
        setIsLoggedIn(false);
      } finally {
        setIsLoading(false); // done checking
      }
    };

    const timer = setTimeout(checkLogin, 50);

    return ()=> clearTimeout(timer);

  }, []);

  // Show loading screen while checking
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // If not logged in → redirect to login
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  //If logged in → show the protected page
  return children;
};
