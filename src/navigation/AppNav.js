import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

// Giả định bạn đã có các Navigator
import AuthStack from './AuthStack'; // Chứa màn hình Login
import MainTab from './MainTab';     // Chứa màn Explorer & Account

const AppNav = () => {
  const { userToken } = useAuth();

  return (
    <NavigationContainer>
      {/* Nếu có token thì vào thẳng Home, không thì ở màn Login */}
      {userToken !== null ? <MainTab /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNav;