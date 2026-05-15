"use client";

//this is the main file that manages authentication state and logic,like login,logout and checking if user is already logged in on page load.It uses React Context API to provide auth state and functions to the entire app. It also uses axios instance to make API calls to the backend for authentication related operations.
//can also say this is the brain that checks user authentication
import { createContext, useContext, useEffect, useState } from "react";
import { API_ENDPOINTS } from "../constants/apiConstants";
import { axiosPrivate } from "../api/axios";




// Create context
const AuthContext = createContext(null);

// Provider (wraps entire app)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user already logged in (on page load)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axiosPrivate.get(API_ENDPOINTS.CHECK_AUTH); //API to check if user is authenticated and get user details

        setUser(res.data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // LOGIN FUNCTION
  const login = async (formData) => {
    const res = await axiosPrivate.post(API_ENDPOINTS.LOGIN, formData);

  
    

    // Backend already sets cookies
    setUser({
      email: res.data.email,
      userName: res.data.userName,
      role: res.data.role,
    });
  };

  // LOGOUT FUNCTION
  const logout = async () => {
    await axiosPrivate.post(API_ENDPOINTS.LOGOUT);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};



// Custom hook (easy access)
export const useAuth = () => { //shortcut so that we can use useAuth() instead of useContext(AuthContext) in our components
  return useContext(AuthContext);
};