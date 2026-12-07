//AuthContext.jsx
//responsible for managing and sharing the authenticated user's information.
//provides login, logout and user update functions through React Context.

import { createContext, useContext, useEffect, useState } from "react";

//creating a context which will be responsible of saving info and sharing info of the connected user
const AuthContext = createContext(null);

//this component let other components get information of the current connected user
//children- the components which gets the information
//providing the authentication state and functions to all child components
export function AuthProvider({ children }) {
  //user details
  const [user, setUser] = useState(null);
  //checking if the user is still connecting
  const [loading, setLoading] = useState(true);

  // Check if a user is already logged in (also gets user session info)
  useEffect(() => {
    //checking the current user's login session
    async function checkUser() {
      try {
        const response = await fetch("/api/login/user");

        if (!response.ok) {
          setUser(null);
          return;
        }

        const data = await response.json();

        setUser(data.success ? data.user : null);
      } catch (error) {
        console.error("Error checking logged in user:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkUser();
  }, []);

  // Save logged in user
  //saving the logged-in user's details in the context
  function login(userData) {
    setUser(userData);
  }

  // Update logged in user details
  //updating the current user's details without replacing the entire user object
  function updateUser(updatedDetails) {
    setUser((prevUser) =>
      prevUser ? { ...prevUser, ...updatedDetails } : null,
    );
  }

  // Log out user
  //logging out the user through the server and clearing the context
  async function logout() {
    try {
      const response = await fetch("/api/header/logout", {
        method: "GET",
      });

      const data = await response.json();

      if (response.ok && data.success) setUser(null);

      return data;
    } catch (error) {
      console.error("Error logging out:", error);

      return {
        success: false,
        message: "Couldn't log out. Please try again.",
      };
    }
  }

  const isAuthenticated = user !== null; //checks if the user is connected or if the user is a host

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

//providing access to the authentication context for other components
export function useAuth() {
  return useContext(AuthContext);
}
