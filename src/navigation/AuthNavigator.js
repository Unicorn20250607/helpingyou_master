// src/navigation/AuthNavigator.js 完整修复版
import {
  TouchableOpacity,
  Linking,
  View,
  Text,
  Dimensions,
  Image,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import style, { sliderWidth } from '../utils/style';
import LoginScreen from '../page/Login/LoginScreen';
import DeleteAccountScreen from '../page/Login/DeleteAccountScreen';
import ForgetpasswordScreen from '../page/Login/ForgetpasswordScreen';
import TandcScreen from '../page/Login/TandcScreen';
import RegisterScreen from '../page/Login/RegisterScreen';
import ServiceScreen from '../page/Login/ServiceScreen';
import LocationScreen from '../page/Login/LocationScreen';
import ClothingCategoryScreen from '../page/Login/ClothingCategoryScreen';
import Icon from 'react-native-vector-icons/Ionicons';

const Stack = createNativeStackNavigator();
const AuthNavigator = ({ navigation, route }) => {
  const { onLogin } = route?.params || {};
  
  // 通用返回函数（使用当前 Stack 的导航实例）
  const handleGoBack = (stackNavigation) => {
    // 优先用当前 Stack 的 goBack
    stackNavigation.goBack();
  };

  return (
    <Stack.Navigator initialRouteName="Login">
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{
          headerTitleAlign: 'center',
          headerTitle: () => (
            <View
              style={{
                alignSelf:'center',
                width: sliderWidth - 120,
                alignItems: 'center',
                flexDirection: 'column',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  color: '#ffffff',
                  marginTop: 15,
                  fontSize: 18,
                  fontWeight: 'bold',
                }}>
                登入
              </Text>
              <View
                style={{
                  backgroundColor: '#1F0B71',
                  height: 30,
                  width: sliderWidth,
                }}
              />
            </View>
          ),
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          // 登录页隐藏返回按钮（首页）
          headerLeft: null,
        }}
        initialParams={{ onLogin }}
      />
      <Stack.Screen
        name="DeleteAccount"
        component={DeleteAccountScreen}
        options={({ navigation }) => ({ // 解构当前 Stack 的 navigation
          headerTitleAlign: 'center',
          title: '刪除帳號',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }} // 扩大点击区域
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
      {/* 重点修复：Forgetpassword 页面 */}
      <Stack.Screen
        name="Forgetpassword"
        component={ForgetpasswordScreen}
        options={({ navigation }) => ({ // 必须解构当前 Stack 的 navigation
          headerTitleAlign: 'center',
          title: '忘記密碼',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)} // 使用当前 Stack 的导航
              style={{ marginLeft: 15, padding: 5 }} // 增加内边距，扩大点击区域
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
      {/* 以下其他页面（Tandc/Register/Service/Location/ClothingCategory）按相同逻辑修改 */}
      <Stack.Screen
        name="Tandc"
        component={TandcScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '用戶條款及私隱政策',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '註冊',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
      <Stack.Screen
        name="Service"
        component={ServiceScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '請選擇服務類別',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
      <Stack.Screen
        name="Location"
        component={LocationScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '請選擇服務地區',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
      <Stack.Screen
        name="ClothingCategory"
        component={ClothingCategoryScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '選擇證件類別',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => handleGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
        initialParams={{ onLogin }}
      />
    </Stack.Navigator>
  );
};

export default AuthNavigator;