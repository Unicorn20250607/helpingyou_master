import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  View,
  Text,
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
  TextInput,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import axios from '../../component/AxiosNet';
import {
  launchImageLibrary as _launchImageLibrary,
  launchCamera as _launchCamera,
} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import JPush from 'jpush-react-native';
import DeviceInfo from 'react-native-device-info';

const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const LoginScreen = ({ route, navigation }) => {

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

  const { onLogin } = route?.params || {};
  const [registerID, setregisterID] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [isShowLogin, setIsShow] = useState(true);
  const [isLoading, setIsLoading] = useState(false); // 新增：登录按钮加载状态
  useEffect(() => {
    JPush.init({
      appKey: '10338d1e88c41a007b567769',
      channel: 'default',
      production: 1,
      debug: false,
    });
    JPush.getRegistrationID(result => {
      setregisterID(JSON.stringify(result.registerID));
    });
  }, []);

  // 初始化加载逻辑（修复无限循环）
  const fetchMyAPI = async () => {
    const udid = await getDeviceUniqueId();
    try {
      setIsShow(true); // 显示加载中
      const loginData = await axios.post('Apps/LoginData', {
        udid: udid,
      });
      
      if (loginData.data.code === 0) {
        // 自动登录成功
        await AsyncStorage.setItem('loginuid', loginData.data.data.uid || '');
        navigation.navigate('MainTab', { isLoggedIn: true });
      } else {
        setIsShow(false); // 显示登录表单
      }
    } catch (error) {
      console.error('初始化登录失败:', error);
      setIsShow(false); // 加载失败也显示登录表单
    }
  };

  // 核心修复：解开登录函数注释并优化逻辑
  const ComFirmLogin = async () => {
    // 1. 输入校验
    const udid = await getDeviceUniqueId();
    if (!phone.trim() || !password.trim()) {
      Alert.alert('提示', '請輸入電話號碼和登入密碼', [{ text: '確定' }]);
      return;
    }
    // 2. 防止重复点击
    if (isLoading) return;
    setIsLoading(true);
    try {
      // 3. 发起登录请求
      const loginData = await axios.post('Apps/LoginData', {
        phone: phone.trim(),
        password: password.trim(),
        registerID: registerID || '',
        udid: udid,
      });

      // 4. 处理登录结果
      Alert.alert('提示', loginData.data.message || '操作完成', [{ text: '確定' }]);
      
      if (loginData.data.code === 0) {
        // 登录成功：存储用户ID + 跳转到主页面
        if (loginData.data?.data?.uid) {
          await AsyncStorage.setItem('loginuid', loginData.data.data.uid);
        }
        
        // 通知上层登录成功（如果有回调）
        if (typeof onLogin === 'function') {
          onLogin(true);
        }
        
        // 跳转主页面
        setTimeout(() => {
          navigation.navigate('MainTab', { isLoggedIn: true });
        }, 800);
      }
    } catch (error) {
      // 5. 捕获网络/接口错误
      Alert.alert('錯誤', error.message || '登錄失敗，請稍後再試', [{ text: '確定' }]);
      console.error('登录请求失败:', error);
    } finally {
      // 6. 结束加载状态
      setIsLoading(false);
    }
  };

  // 修复：useEffect 添加空依赖数组，避免无限循环
  useEffect(() => {
    fetchMyAPI();
    getDeviceUniqueId();
  }, []);

  return (
    <>
      {isShowLogin ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator color="#009b88" size="large" style={{ marginTop: '60%' }} />
          <Text style={{ textAlign: 'center', color: '#010101', marginTop: 10 }}>加載中...</Text>
        </View>
      ) : (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <View style={{ alignItems: 'center', flex: 1, paddingVertical: 20 }}>
              {/* Logo 区域 */}
              <View style={{ flexDirection: 'column', alignItems: 'center' }}>
                <Image
                  style={{ marginTop: 40, width: 180, height: 180 }}
                  resizeMode="contain"
                  source={require('../../img/logo.png')}
                />
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: 5,
                  }}>
                  <Text style={{ fontSize: 18, color: '#1F0B71' }}>彈性工作</Text>
                  <Text style={{ fontSize: 18, color: '#1F0B71' }}>｜額外收入｜</Text>
                  <Text style={{ fontSize: 18, color: '#1F0B71' }}>自選工作</Text>
                </View>
              </View>

              {/* 手机号输入框 */}
              <View style={{ marginTop: 20 }}>
                <TextInput
                  placeholderTextColor="#808080"
                  placeholder="電話號碼"
                  style={{
                    width: SLIDER_WIDTH - 80,
                    height: 48,
                    backgroundColor: '#eaeaea',
                    borderRadius: 10,
                    textAlign: 'left',
                    fontSize: 18,
                    paddingLeft: 10,
                    color: '#9e9e9e',
                  }}
                  value={phone}
                  onChangeText={text => setPhone(text)}
                  keyboardType="phone-pad" // 优化：手机号键盘
                />
              </View>

              {/* 密码输入框 */}
              <View style={{ marginTop: 20 }}>
                <TextInput
                  placeholderTextColor="#808080"
                  placeholder="登入密碼"
                  style={{
                    width: SLIDER_WIDTH - 80,
                    height: 48,
                    backgroundColor: '#eaeaea',
                    color: '#9e9e9e',
                    borderRadius: 10,
                    textAlign: 'left',
                    fontSize: 18,
                    paddingLeft: 10,
                  }}
                  value={password}
                  onChangeText={text => setPassword(text)}
                  secureTextEntry // 优化：密码隐藏
                />
              </View>

              {/* 登录按钮（核心修复：添加加载状态） */}
              <View style={{ marginTop: 20 }}>
                <TouchableOpacity
                  onPress={ComFirmLogin}
                  disabled={isLoading} // 加载中禁用按钮
                  style={{
                    width: SLIDER_WIDTH - 80,
                    height: 40,
                    backgroundColor: isLoading ? '#663399' : '#1F0B71', // 加载中变浅
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    borderRadius: 10,
                    opacity: isLoading ? 0.8 : 1,
                  }}>
                  {isLoading ? (
                    <ActivityIndicator color="#ffffff" size="small" />
                  ) : (
                    <Text
                      style={{
                        fontSize: 22,
                        color: '#ffffff',
                        fontWeight: 'bold',
                      }}>
                      登入
                    </Text>
                  )}
                </TouchableOpacity>
              </View>

              {/* 刪除帳號/忘記密碼 */}
              <View
                style={{
                  flexDirection: 'row',
                  marginBottom: 50,
                  justifyContent: 'space-between',
                  width: '70%',
                  alignItems: 'center',
                  marginTop: 20,
                }}>
                <TouchableOpacity
    
                  onPress={() => navigation.navigate('DeleteAccount')}>
                  <View
                    style={{
                      alignItems: 'center',
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 24, height: 24 }}
                      source={require('../../img/delete.png')}
                    />
                    <Text style={{ color: 'red', fontSize: 20, marginLeft: 5 }}>刪除帳號</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
         
                  onPress={() => navigation.navigate('Forgetpassword')}>
                  <View
                    style={{
                      alignItems: 'center',
                      flexDirection: 'row',
                      justifyContent: 'center',
                    }}>
                    <Image
                      style={{ width: 28, height: 28 }}
                      source={require('../../img/forgetpassword.png')}
                    />
                    <Text style={{ color: 'red', fontSize: 20, marginLeft: 5 }}>忘記密碼</Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* 註冊提示 */}
              <Text
                style={{
                  fontSize: 16,
                  textAlign: 'center',
                  marginTop: 20,
                  color: 'red',
                }}>
                尚未成為幫緊你師傅？
              </Text>
              <View style={{ marginTop: 5, alignItems: 'center' }}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Tandc')}
                  style={{
                    width: SLIDER_WIDTH - 80,
                    height: 40,
                    backgroundColor: '#ffbf00',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 10,
                  }}>
                  <Text
                    style={{
                      fontSize: 22,
                      color: '#010101',
                      fontWeight: 'bold',
                    }}>
                    立即註冊
                  </Text>
                </TouchableOpacity>
              </View>
              {/* <View style={{height:40}}></View> */}
              {/* 客服信息 */}
              <View
                style={{
                  flex: 1,
                  // justifyContent: 'flex-end',
                  alignItems: 'flex-start',
                  marginBottom: 30,
                  marginTop: 8,
                }}>
                <Text
                  style={{
                    fontSize: 16,
                    color: 'red',
                    // marginLeft: 70,
                    marginBottom: 5,
                  }}>
                  如有疑問，請於辦公時間向客服查詢
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    // marginLeft: 65,
                  }}>
                  <Image
                    style={{ width: 36, height: 36 }}
                    source={require('../../img/WhatsApp.png')}
                  />
                  <Text style={{ fontSize: 16, color: '#9e9e9e', marginLeft: 5 }}>+852 6123 7080</Text>
                </View>
                <View style={{height:40}}></View>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneInput: {
    width: SLIDER_WIDTH,
    textAlign: 'center',
    height: 40,
    fontSize: 16,
    backgroundColor: '#eaeaea',
    color: '#9e9e9e',
    borderRadius: 5,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
});

export default LoginScreen;