import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Button,
  Linking,
  Switch,
  Dimensions,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  TouchableHighlight,
} from 'react-native';
// import RNPickerSelect from 'react-native-picker-select';
//import * as i18n from '../../i18n/i18n';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useIsFocused } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import {
  setLanguage,
  setDeliver,
  setCurrency,
  setNotifications,
} from '../../redux/actions';
import axios from '../../component/AxiosNet';
import { uri } from '@env';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import useJPush from '../Hooks/useJPush';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
// import * as Updates from 'expo-updates';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
const Setting = ({ navigation }) => {

  const getDeviceUniqueId = async () => {
    try {
      // 核心：await 等待 Promise 解析，获取真正的字符串结果
      const uniqueId = await DeviceInfo.getUniqueId();
      console.log('getUniqueId', uniqueId); // 输出：getUniqueId 12345678-xxxx-xxxx-xxxx
      return uniqueId;
    } catch (error) {
      console.error('获取设备唯一标识失败：', error);
      return ''; // 异常时返回空字符串
    }
  };

  // useJPush();
  const [isorderEnabled, setIsorderEnabled] = useState(false); 
  const [ismessageEnabled, setIsmessageEnabled] = useState(false);
  const ordertoggleSwitch = () =>
    setIsorderEnabled(previousState => !previousState);
  const messagetoggleSwitch = () =>
    setIsmessageEnabled(previousState => !previousState);
  const [isLoading, seIsLoading] = useState(true);

  //i18n.setI18nConfig();
  // const { language, deliver, currency, notifications } = useSelector(
  //   state => state.settingReducer,
  // );
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  async function fetchMyAPI() {
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const GetUserSettingStatus = await axios.get('Apps/GetUserSettingStatus', {
      params: {
        uid: receive_user_id,
      },
    });
    if (GetUserSettingStatus) {
      if (GetUserSettingStatus.data.data.app_push == '1') {
        setIsorderEnabled(true);
      } else {
        setIsorderEnabled(false);
      }
      if (GetUserSettingStatus.data.data.message_push == '1') {
        setIsmessageEnabled(true);
      } else {
        setIsmessageEnabled(false);
      }
    }
  }
  const ComFirmLogout = async () => {
    const udid = await getDeviceUniqueId();

    response = await axios.post('Apps/logOut', {
      udid: udid,
    });
    Alert.alert(response.data.msg)
    setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [
          {
            name: 'Auth', // 与 RootNavigator 中注册的名称一致
            state: {
              routes: [{ name: 'Login' }] // 与 AuthNavigator 中注册的名称一致
            }
          }
        ]
      });
    
      // navigation.navigate('LoginScreen');
    }, 800);
  }
  const ChangeUserPushSettingStatus = async () => {
    const app_push = isorderEnabled ? 0 : 1;
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const res = await axios.post('Apps/ChangeUserSettingStatus', {
      uid: receive_user_id,
      app_push: app_push,
    });
  };
  const ChangeUserMessageSettingStatus = async () => {
    const message_push = ismessageEnabled ? 0 : 1;
    console.log('message_push' + message_push);
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const res = await axios.post('Apps/ChangeUserSettingStatus', {
      uid: receive_user_id,
      message_push: message_push,
    });
  };
  useEffect(() => {
    seIsLoading(true);
    getDeviceUniqueId();
    try {
      fetchMyAPI().then(() => seIsLoading(false));
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);

  return (
    <>
      {isLoading ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{ marginTop: '40%' }}
          />
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            backgroundColor: '#ffffff',
          }}>
          <ScrollView style={{marginBottom:15}}>
            <View
              style={{
                height: 45,
                backgroundColor: '#f8ba00',
                justifyContent: 'center',
              }}>
              <Text style={{ color: '#010101', margin: 8, fontSize: 16 }}>
                通知
              </Text>
            </View>
            <View
              style={{
                backgroundColor: '#ffffff',
                // height: 60,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  height: 55,
                  justifyContent: 'space-between',
                }}>
                <View
                  style={{
                    marginLeft: 5,
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Image
                    style={{ width: 30, height: 30 }}
                    source={require('../../ImgSetting/1.png')}
                  />
                  {/* <MaterialCommunityIcons
                name="bullhorn-outline"
                size={24}
                style={{ color: '#1F0B71' }}>

              </MaterialCommunityIcons> */}
                  <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>
                    柯打通知
                  </Text>
                </View>
                <Switch
                  trackColor={{ false: '#767577', true: '#81b0ff' }}
                  thumbColor={isorderEnabled ? '#f5dd4b' : '#f4f3f4'}
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={newValue => {
                    ordertoggleSwitch(newValue); // 假设这是切换状态的函数，需传入新值
                    ChangeUserPushSettingStatus(); //
                  }}
                  value={isorderEnabled}
                />
              </View>
              <View
                style={{
                  height: 1,
                  width: windowWidth,
                  backgroundColor: '#010101',
                }}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                height: 55,
                justifyContent: 'space-between',
              }}>
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <Image
                  style={{ width: 30, height: 30 }}
                  source={require('../../ImgSetting/2.png')}
                />
                {/* <MaterialCommunityIcons
              name="message-processing"
              size={24}
              style={{ color: '#1F0B71' }}></MaterialCommunityIcons> */}

                <Text style={{ fontSize: 16, marginLeft: 8 , color: '#010101'}}>訊息通知</Text>
              </View>
              <Switch
                trackColor={{ false: '#767577', true: '#81b0ff' }}
                thumbColor={ismessageEnabled ? '#f5dd4b' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={newValue => {
                  messagetoggleSwitch(newValue); // 假设这是切换状态的函数，需传入新值
                  ChangeUserMessageSettingStatus(); //
                }}
                value={ismessageEnabled}
              />
            </View>
            <View
              style={{
                height: 45,
                backgroundColor: '#f8ba00',
                justifyContent: 'center',
              }}>
              <Text style={{ color: '#010101', margin: 8, fontSize: 16, color: '#010101' }}>
                資訊
              </Text>
            </View>

            <View
              style={{
                backgroundColor: '#ffffff',
                height: 1,
                width: windowWidth,
                alignSelf: 'center',
                margin: 4,
              }}
            />

            <View
              style={{
                backgroundColor: '#ffffff',
              }}>
              <TouchableOpacity onPress={() => navigation.navigate('FAQ')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // height: 55,
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      marginLeft: 5,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      source={require('../../ImgSetting/3.png')}
                    />
                    {/* <MaterialIcons
                  name="priority-high"
                  size={24}
                  style={{ color: '#1F0B71' }}></MaterialIcons> */}
                    <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>常見問題</Text>
                  </View>

                  <FontAwesome
                    name="angle-right"
                    size={40}
                    style={{ color: '#1F0B71', marginRight: 20 }}
                  />
                </View>
              </TouchableOpacity>

              <View
                style={{
                  backgroundColor: '#9e9e9e',
                  height: 1,
                  width: windowWidth,
                  alignSelf: 'center',
                  margin: 8,
                }}
              />
              <TouchableOpacity onPress={() => navigation.navigate('Privacy')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // height: 55,
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      marginLeft: 5,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      source={require('../../ImgSetting/4.png')}
                    />
                    {/* <MaterialIcons
                  name="privacy-tip"
                  size={24}
                  style={{ color: '#1F0B71' }}></MaterialIcons> */}
                    <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>隱私政策</Text>
                  </View>

                  <FontAwesome
                    name="angle-right"
                    size={40}
                    style={{ color: '#1F0B71', marginRight: 20 }}
                  />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  backgroundColor: '#9e9e9e',
                  height: 1,
                  width: windowWidth,
                  alignSelf: 'center',
                  margin: 8,
                }}
              />
              <TouchableOpacity onPress={() => navigation.navigate('About')}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // height: 55,
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      marginLeft: 5,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      source={require('../../ImgSetting/5.png')}
                    />
                    {/* <MaterialIcons
                  name="people-alt"
                  size={24}
                  style={{ color: '#1F0B71' }}></MaterialIcons> */}
                    <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>關於我們</Text>
                  </View>

                  <FontAwesome
                    name="angle-right"
                    size={40}
                    style={{ color: '#1F0B71', marginRight: 20 }}
                  />
                </View>
              </TouchableOpacity>
            </View>
            <View
              style={{
                backgroundColor: '#ffffff',
                height: 1,
                width: windowWidth,
                alignSelf: 'center',
                margin: 4,
              }}
            />

            <View
              style={{
                height: 45,
                backgroundColor: '#f8ba00',
                justifyContent: 'center',
              }}>
              <Text style={{ color: '#010101', margin: 8, fontSize: 16, color: '#010101' }}>
                其他
              </Text>
            </View>
            <View
              style={{
                backgroundColor: '#ffffff',
                height: 1,
                width: windowWidth,
                alignSelf: 'center',
                margin: 4,
              }}
            />

            <View
              style={{
                backgroundColor: '#ffffff',
              }}>
              {/* <View
            style={{
              marginTop: 5,
              flexDirection: 'row',
              alignItems: 'center',
              // height: 55,
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                marginLeft: 5,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <MaterialIcons
                name="notifications"
                size={24}
                style={{ color: '#010101' }}></MaterialIcons>
              <Text style={{ fontSize: 14 }}>連結過往柯打及對話紀錄</Text>
            </View>

            <FontAwesome
              name="angle-right"
              size={40}
              style={{ color: '#010101', marginRight: 20 }}></FontAwesome>
          </View> */}
              {/* <View
            style={{
              backgroundColor: '#9e9e9e',
              height: 1,
              width: windowWidth,
              alignSelf: 'center',
              margin: 8,
            }}></View> */}

              <View
                style={{
                  backgroundColor: '#ffffff',
                  // height: 60,
                }}>
                {/* <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              height: 55,
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                marginLeft: 5,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
               <Image
                  style={{ width: 30, height: 30 }}
                  source={require('../../ImgSetting/6.png')}></Image>

              <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>較大字型</Text>
            </View>
            <Switch
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={isorderEnabled ? '#f5dd4b' : '#f4f3f4'}
              ios_backgroundColor="#3e3e3e"
              onValueChange={ordertoggleSwitch}
              value={isorderEnabled}
            />
          </View> */}
                {/* <View
            style={{
              height: 1,
              width: windowWidth,
              backgroundColor: '#010101',
            }}></View> */}
              </View>

              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(
                    'https://play.google.com/store/apps/details?id=com.boss.helpingyoumas',
                  )
                }>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      marginLeft: 5,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      source={require('../../ImgSetting/7.png')}
                    />
                    <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>
                      為幫緊你評分
                    </Text>
                  </View>

                  <FontAwesome
                    name="angle-right"
                    size={40}
                    style={{ color: '#1F0B71', marginRight: 20 }}
                  />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  backgroundColor: '#9e9e9e',
                  height: 1,
                  width: windowWidth,
                  alignSelf: 'center',
                  margin: 8,
                }}
              />

              {/* <TouchableOpacity
            onPress={() =>
              navigation.navigate('ComAndInq')
            }>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}>
              <View
                style={{
                  marginLeft: 5,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>

                <Image
                  style={{ width: 30, height: 30 }}
                  source={require('../../ImgSetting/8.png')}></Image>
                <Text style={{ fontSize: 16, marginLeft: 8 }}>意見及查詢</Text>
              </View>

              <FontAwesome
                name="angle-right"
                size={40}
                style={{ color: '#1F0B71', marginRight: 20 }}></FontAwesome>
            </View>
          </TouchableOpacity> */}

              {/* <View
            style={{
              backgroundColor: '#9e9e9e',
              height: 1,
              width: windowWidth,
              alignSelf: 'center',
              margin: 8,
            }}></View> */}

              <TouchableOpacity
                onPress={() =>
                  Linking.openURL(
                    'https://play.google.com/store/apps/details?id=com.boss.helpingyoumas',
                  )
                }>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      marginLeft: 5,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      source={require('../../ImgSetting/8.png')}
                    />
                    <Text style={{ fontSize: 16, marginLeft: 8, color: '#010101' }}>
                      {' '}
                      下載幫緊你用户版
                    </Text>
                  </View>
                  <FontAwesome
                    name="angle-right"
                    size={40}
                    style={{ color: '#1F0B71', marginRight: 20 }}
                  />
                </View>
              </TouchableOpacity>

              <View
                style={{
                  backgroundColor: '#9e9e9e',
                  height: 1,
                  width: windowWidth,
                  alignSelf: 'center',
                  margin: 8,
                }}
              />
              <TouchableOpacity
                onPress={() =>
                  Linking.openURL('whatsapp://send?phone=+85261237080')
                }>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // height: 55,
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      marginLeft: 6,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      source={require('../../ImgSetting/9.png')}
                    />
                    {/* <AntDesign
                  name="like2"
                  size={24}
                  style={{ color: '#1F0B71' }}></AntDesign> */}
                    <Text style={{ fontSize: 16, marginLeft: 7, color: '#010101' }}>
                      聯絡客戶服務專員（師傅）
                    </Text>
                  </View>
                  <FontAwesome
                    name="angle-right"
                    size={40}
                    style={{ color: '#1F0B71', marginRight: 20 }}
                  />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  backgroundColor: '#9e9e9e',
                  height: 1,
                  width: windowWidth,
                  alignSelf: 'center',
                  margin: 8,
                }}
              />

              {/* <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              // height: 55,
              justifyContent: 'space-between',
            }}>
            <View
              style={{
                marginLeft: 5,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <MaterialIcons
                name="notifications"
                size={24}
                style={{ color: '#010101' }}></MaterialIcons>
              <Text style={{ fontSize: 14 }}>給師傅打賞及支持</Text>
            </View>

            <FontAwesome
              name="angle-right"
              size={40}
              style={{ color: '#010101', marginRight: 20 }}></FontAwesome>
          </View> */}
            </View>
            <View>
              <Text
                style={{
                  margin: 8,
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#1F0B71',
                }}>
                版本 v1.0
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => {
                ComFirmLogout();
              }}
              style={{
                backgroundColor: '#002160',
                alignItems: 'center',
                justifyContent: 'center',
                width: 200,
                height: 40,
                alignSelf: 'center',
                borderRadius: 10,
              }}>
              <Text
                style={{
                  margin: 8,
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: '#ffffff',
                }}>
                登出
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}
    </>
  );
};

export default Setting;
