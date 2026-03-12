import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(null); // null = chưa login

  const login = () => {
    // Giả sử đăng nhập thành công, ta set một token bất kỳ
    setUserToken('secret-token-123');
  };

  const logout = () => {
    setUserToken(null);
  };

  return (
    <AuthContext.Provider value={{ userToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook để dùng nhanh hơn (thay vì gọi useContext liên tục)
export const useAuth = () => useContext(AuthContext);