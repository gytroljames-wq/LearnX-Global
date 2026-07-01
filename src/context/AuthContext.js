import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [accountType, setAccountType] = useState(null); // basic, premium-school, premium-individual
  const [userRole, setUserRole] = useState(null); // teacher, learner, student
  const [schoolData, setSchoolData] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    setAccountType(userData.accountType);
    setUserRole(userData.role);
    if (userData.accountType === 'premium-school') {
      setSchoolData(userData.school);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setAccountType(null);
    setUserRole(null);
    setSchoolData(null);
  };

  return (
    <AuthContext.Provider value={{
      isLoggedIn,
      user,
      accountType,
      userRole,
      schoolData,
      handleLogin,
      handleLogout,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
