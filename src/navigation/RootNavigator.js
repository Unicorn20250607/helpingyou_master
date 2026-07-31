// RootNavigator.js 修正版
import React, { useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabNavigator from './MainTabNavigator';
import AuthNavigator from './AuthNavigator';
// 临时注释 Redux 相关导入（先让导航正常运行）
// import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  // 临时：用本地状态替代 Redux 的登录状态（后续可改回 Redux）
  const [userToken, setUserToken] = useState(null);

  // 登录成功的回调（传给 AuthNavigator）
  const handleLoginSuccess = (token) => {
    setUserToken(token); // 更新本地登录状态
  };

  return (
    <Stack.Navigator 
      initialRouteName={userToken ? "MainTab" : "Auth"} 
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="MainTab" component={MainTabNavigator} />
      <Stack.Screen 
        name="Auth" 
        component={AuthNavigator} 
        initialParams={{ onLogin: handleLoginSuccess }} // 传递登录回调
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;