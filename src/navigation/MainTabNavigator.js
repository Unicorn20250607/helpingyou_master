import React, { useState, useEffect } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FeatherIcons from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Icon from 'react-native-vector-icons/Ionicons';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';

import { useIsFocused } from '@react-navigation/native';
import {
  TouchableOpacity,
  Linking,
  View,
  Text,
  Dimensions,
  Image,
} from 'react-native';
import axios from '../component/AxiosNet';

// 柯打相关页面
import SearchScreen from '../page/Search/SearchScreen';
import SearchDetailScreen from '../page/Search/SearchDetailScreen';
import SearchMemorandumScreen from '../page/Search/SearchMemorandumScreen';
import SearchReportScreen from '../page/Search/SearchReportScreen';
import SearchRemarkScreen from '../page/Search/SearchRemarkScreen';
import SearchChatScreen from '../page/Search/SearchChatScreen';



// 訊息相关页面
import ChatScreen from '../page/Chat/ChatScreen';
import ChatListScreen from '../page/Chat/ChatListScreen';

// 用戶中心相关页面
import UserProfileScreen from '../page/User/UserProfileScreen';
import UserProcessingScreen from '../page/User/UserProcessingScreen';
import UserHistoryScreen from '../page/User/UserHistoryScreen';
import UserMonthlyplanScreen from '../page/User/UserMonthlyplanScreen';
import UserChangeMonthlyplanScreen from '../page/User/UserChangeMonthlyplanScreen';
import UserCenterScreen from '../page/User/UserCenterScreen';
import UserAboutSystemScreen from '../page/User/UserAboutSystemScreen';
import UserSelfScreen from '../page/User/UserSelfScreen';
import UserChangePasswordScreen from '../page/User/UserChangePasswordScreen';
import UserUploadScreen from '../page/User/UserUploadScreen';
import UserWorksScreen from '../page/User/UserWorksScreen';
import UserMessageScreen from '../page/User/UserMessageScreen';
import UserServiceScreen from '../page/User/UserServiceScreen';
import UserLocationScreen from '../page/User/UserLocationScreen';
import UserClothingCategoryScreen from '../page/User/UserClothingCategoryScreen';
import UserShowAddressScreen from '../page/User/UserShowAddressScreen';
import UserShowCategoryScreen from '../page/User/UserShowCategoryScreen';
import UserCommentScreen from '../page/User/UserCommentScreen';

// 設定相关页面
import SettingScreen from '../page/Setting/SettingScreen';
import FAQScreen from '../page/Setting/FAQScreen';
import PrivacyScreen from '../page/Setting/PrivacyScreen';
import AboutScreen from '../page/Setting/AboutScreen';
import ComAndInqScreen from '../page/Setting/ComAndInqScreen';

import * as i18n from '../i18n/i18n';
import style, { sliderWidth } from '../utils/style';

// 移除未定义的 Redux 导入
// import { useSelector, useDispatch } from 'react-redux';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const windowWidth = Dimensions.get('window').width;

// 通用安全返回函数
const safeGoBack = (navigation) => {
  // 判断是否有可返回页面
  const canGoBack = navigation.canGoBack?.() || false;
  if (canGoBack) {
    navigation.goBack();
  } else {
    console.log('无返回页面');
  }
};

const MainTabNavigator = ({ navigation }) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Page" component={TabNavigator} />
      <Stack.Screen
        name="Setting"
        options={{ headerShown: true }}
        component={SettingScreen}
      />
      <Stack.Screen
        name="SearchDetail"
        component={SearchDetailScreen}
        options={SearchDetailScreen.navigationOptions}
      />
     
    </Stack.Navigator>
  );
};

const SearchScreenStack = ({ navigation }) => {
  // 移除未定义的 Redux 状态读取
  // const { searchListTitle } = useSelector(state => state.shoppingReducer);

  return (
    <Stack.Navigator
      initialRouteName={'Search'}
      screenOptions={{
        headerShown: true,
      }}>
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{
          headerTitleAlign: 'center',
          headerTitle: () => (
            <View
              style={{
                alignSelf: 'center',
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
                柯打狀態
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
          // 首页隐藏返回按钮
          headerLeft: null,
        }}
      />
      <Stack.Screen
        name="SearchRemarkScreen"
        component={SearchRemarkScreen}
        options={SearchRemarkScreen.navigationOptions}
      />
      <Stack.Screen
        name="SearchDetail"
        component={SearchDetailScreen}
        options={SearchDetailScreen.navigationOptions}
      />
      <Stack.Screen
        name="SearchMemorandum"
        component={SearchMemorandumScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '工程進度及備忘',
          headerStyle: { backgroundColor: '#1F0B71' },
          headerTintColor: '#fff',
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="SearchChatScreen"
        component={SearchChatScreen}
        options={{
          headerShown: false,
          headerTitleAlign: 'center',
          title: '師傅資料',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
      <Stack.Screen
        name="SearchReportScreen"
        component={SearchReportScreen}
        options={SearchReportScreen.navigationOptions}
      />
    </Stack.Navigator>
  );
};

const SettingScreenStack = ({ navigation }) => {
  // 移除未定义的 Redux 状态读取
  // const { searchListTitle } = useSelector(state => state.shoppingReducer);
  
  return (
    <Stack.Navigator
      initialRouteName={'Setting'}
      screenOptions={{
        headerShown: true,
      }}>
      <Stack.Screen
        name="Setting"
        component={SettingScreen}
        options={{
          headerTitleAlign: 'center',
          headerTitle: () => (
            <View
              style={{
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
                設定及其他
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
          // 首页隐藏返回按钮
          headerLeft: null,
        }}
      />
      <Stack.Screen
        name="FAQ"
        component={FAQScreen}
        options={{
          headerTitleAlign: 'center',
          title: '常見問題',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
      <Stack.Screen
        name="Privacy"
        component={PrivacyScreen}
        options={{
          headerTitleAlign: 'center',
          title: '隱私政策',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerTitleAlign: 'center',
          title: '關於我們',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
      <Stack.Screen
        name="ComAndInq"
        component={ComAndInqScreen}
        options={{
          headerTitleAlign: 'center',
          title: '',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
    </Stack.Navigator>
  );
};

const ChatScreenStack = ({ navigation }) => {
  // 移除未定义的 Redux 状态读取
  // const { userToken } = useSelector(state => state.loginReducer);
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}>
      <Stack.Screen
        name="ChatList"
        component={ChatListScreen}
        options={{
          headerTitleAlign: 'center',
          headerTitle: () => (
            <View
              style={{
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
                訊息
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
          // 首页隐藏返回按钮
          headerLeft: null,
        }}
      />
       <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={({ navigation }) => ({ 
          // 解构当前导航实例
          headerShown:false,
          headerTitleAlign: 'center',
          title: '聊天室',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }} // 扩大点击区域
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      {/* <Stack.Screen
        name="Chat"
        component={ChatScreen}
        options={{
          headerTitleAlign: 'center',
          headerShown: false,
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
        }}
      /> */}
    </Stack.Navigator>
  );
};

const UserCenterScreenStack = ({ navigation }) => {
  // 移除未定义的 Redux 状态读取
  // const { userToken } = useSelector(state => state.loginReducer);
  
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: true,
      }}>
      <Stack.Screen
        name="UserCenterScreen"
        component={UserCenterScreen}
        options={{
          headerTitleAlign: 'center',
          headerTitle: () => (
            <View
              style={{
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
                用戶中心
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
          // 首页隐藏返回按钮
          headerLeft: null,
        }}
      />
      <Stack.Screen
        name="UserAboutSystemScreen"
        component={UserAboutSystemScreen}
        options={{
          headerTitleAlign: 'center',
          title: '系統說明',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
      <Stack.Screen
        name="UserSelfScreen"
        component={UserSelfScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '自我簡介',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserCommentScreen"
        component={UserCommentScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '評論',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserChangePasswordScreen"
        component={UserChangePasswordScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '更改密碼',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserUploadScreen"
        component={UserUploadScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '上傳證件或證書',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserWorksScreen"
        component={UserWorksScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '作品展示',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserMessageScreen"
        component={UserMessageScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '自動留言',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserServiceScreen"
        component={UserServiceScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '更改服務類別',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserLocationScreen"
        component={UserLocationScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '更改服務地區',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserClothingCategoryScreen"
        component={UserClothingCategoryScreen}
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
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserProfileScreen"
        component={UserProfileScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '編輯個人資料',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserProcessingScreen"
        component={UserProcessingScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '正在處理柯打',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserHistoryScreen"
        component={UserHistoryScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '過往柯打記錄',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserMonthlyplanScreen"
        component={UserMonthlyplanScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '現時付費計劃',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserChangeMonthlyplanScreen"
        component={UserChangeMonthlyplanScreen}
        options={{
          headerTitleAlign: 'center',
          title: '會員計劃',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => null
        }}
      />
      <Stack.Screen
        name="UserShowAddressScreen"
        component={UserShowAddressScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '服務區域',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
      <Stack.Screen
        name="UserShowCategoryScreen"
        component={UserShowCategoryScreen}
        options={({ navigation }) => ({
          headerTitleAlign: 'center',
          title: '服務類別',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerLeft: () => (
            <TouchableOpacity 
              onPress={() => safeGoBack(navigation)}
              style={{ marginLeft: 15, padding: 5 }}
            >
              <Icon
                style={{ fontSize: 35, color: '#ffffff' }}
                name="chevron-back"
              />
            </TouchableOpacity>
          ),
        })}
      />
    </Stack.Navigator>
  );
};

const TabNavigator = ({ navigation }) => {
  // 移除未定义的 Redux 状态读取
  // const { userToken } = useSelector(state => state.loginReducer);
  const insets = useSafeAreaInsets();
  const isFocused = useIsFocused();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarItemStyle: {
          paddingBottom: 5, // 你的原有配置，保留
        },
        tabBarStyle: {

          height: Platform.OS === 'android' ? 60 + insets.bottom : 60,
          paddingVertical: 10,
          backgroundColor: '#fff',

          paddingBottom: insets.bottom,
        },

        tabBarLabel: () => {
          return null;
        },
        tabBarActiveTintColor: '#1F0B71',
      }}>
      <Tab.Screen
        name="SearchScreen"
        component={SearchScreenStack}
        options={{
          tabBarLabel: '柯打',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons
              color={color}
              name="clipboard-text-outline"
              size={28}
            />
          ),
        }}
      />
      <Tab.Screen
        name="ChatScreen"
        component={ChatScreenStack}
        options={{
          headerShown: false,
          title: '訊息',
          tabBarLabel: '訊息',
          headerStyle: {
            backgroundColor: '#1F0B71',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          unmountOnBlur: true,
          tabBarIcon: ({ color, size }) => (
            <Icon color={color} name="chatbox-ellipses-outline" size={28} />
          ),
        }}
      />
      <Tab.Screen
        name="UserCenterScreen"
        component={UserCenterScreenStack}
        options={{
          headerShown: false,
          title: '用戶中心',
          tabBarLabel: '用戶中心',
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 color={color} name="user-circle" size={28} />
          ),
        }}
      />
      <Tab.Screen
        name="SettingScreen"
        component={SettingScreenStack}
        options={{
          headerShown: false,
          tabBarLabel: '設定',
          tabBarIcon: ({ color, size }) => (
            <Icon color={color} name="settings" size={28} />
          ),
          unmountOnBlur: true,
        }}
        tabBarLabel=""
      />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;