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
  Platform,
} from 'react-native';
import axios from '../../component/AxiosNet';
import {
  launchImageLibrary as _launchImageLibrary,
  launchCamera as _launchCamera,
} from 'react-native-image-picker';
import DeviceInfo from 'react-native-device-info';
import JPush from 'jpush-react-native';
import { sliderWidth } from '../../utils/style';

let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const SLIDER_WIDTH = Dimensions.get('window').width - 40;

const RegisterScreen = ({ route, navigation }) => {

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
  // ========== 状态初始化（简化版，统一默认值） ==========
  const routeParams = route.params || {};
  const [isconfirmisService, setconfirmIsService] = useState(routeParams.isservice || '');
  const [isconfirmLocation, setconfirmLocation] = useState(routeParams.isLocation || '');
  const [certificate1, setcertificate1] = useState(routeParams.certificate1 || '');
  const [certificate2, setcertificate2] = useState(routeParams.certificate2 || '');
  const [certificate3, setcertificate3] = useState(routeParams.certificate3 || '');
  const [ImageKey, setImageKey] = useState(''); // 统一为字符串类型
  const [uploadImage1, setUploadImage1] = useState(routeParams.uploadImage1 || '');
  const [uploadImage2, setUploadImage2] = useState(routeParams.uploadImage2 || '');
  const [uploadImage3, setUploadImage3] = useState(routeParams.uploadImage3 || '');
  const [selectedImage1, setSelectedImage1] = useState(routeParams.selectedImage1 || '');
  const [selectedImage2, setSelectedImage2] = useState(routeParams.selectedImage2 || '');
  const [selectedImage3, setSelectedImage3] = useState(routeParams.selectedImage3 || '');
  const [isShow, setIsshow] = useState(false);
  const [type, setType] = useState(routeParams.type || 1);
  const [name, setName] = useState(routeParams.name || '');
  const [phone, setPhone] = useState(routeParams.phone || '');
  const [email, setEmail] = useState(routeParams.email || '');
  const [password, setPassword] = useState(routeParams.password || '');
  const [comfirmpassword, setComfirmpassword] = useState(routeParams.comfirmpassword || '');
  const [reason, setReason] = useState(routeParams.reason || '');
  const [workidnumber1, setworkidnumber1] = useState(routeParams.workidnumber1 || '');
  const [workidnumber2, setworkidnumber2] = useState(routeParams.workidnumber2 || '');
  const [workidnumber3, setworkidnumber3] = useState(routeParams.workidnumber3 || '');
  const [Progress, setProgress] = useState(false);
  const [registerID, setregisterID] = useState('');
  const [uploading, setUploading] = useState(false); // 图片上传加载状态

  // ========== JPush 初始化（仅挂载时执行） ==========
  useEffect(() => {
    // 初始化 JPush
    JPush.init({
      appKey: '10338d1e88c41a007b567769',
      channel: 'default',
      production: 1,
      debug: false,
    });

    // 获取 RegistrationID
    JPush.getRegistrationID((result) => {
      if (result?.registerID) {
        setregisterID(result.registerID);
      } else {
        console.warn('获取 JPush RegistrationID 失败:', result);
      }
    });

    // 组件卸载时销毁 JPush 监听（可选）
    return () => {
      JPush.stopPush();
    };
  }, []);

  // ========== 手机号输入处理（优化版） ==========
  const handlePhoneChange = (text) => {
    const numericText = text.replace(/[^0-9]/g, ''); // 过滤非数字
    const limitedText = numericText.slice(0, 8); // 限制8位
    setPhone(limitedText);
    // 实时提示（可选）
    if (limitedText.length > 0 && limitedText.length < 8) {
      console.log('手机号需输入8位数字');
    }
  };

  // ========== 表单渲染函数（移到 return 外，修复语法错误） ==========
  const renderFormItem = (value, onChangeText, placeholder, isPassword = false, isPhone = false) => {
    return (
      <View style={{ marginVertical: 10 }}>
        <Text style={{ color: 'red', fontSize: 24 }}>*</Text>
        <TextInput
          style={styles.formInput}
          value={value}
          placeholder={placeholder}
          placeholderTextColor={'#9e9e9e'}
          onChangeText={isPhone ? handlePhoneChange : onChangeText}
          secureTextEntry={isPassword}
          keyboardType={isPhone ? 'numeric' : 'default'}
          onEndEditing={() => {
            if (isPhone && value.length !== 8) {
              Alert.alert('提示', '請輸入8位數字的聯絡電話');
            }
          }}
        />
      </View>
    );
  };

  // ========== 图片选择 & 上传逻辑（修复核心错误） ==========
  const openImagePicker = () => {
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };
    launchImageLibrary(options, handleResponse);
  };

  const handleCameraLaunch = () => {
    const options = {
      mediaType: 'photo',
      selectionLimit: 1,
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };
    launchCamera(options, handleResponse);
  };

  const handleResponse = (response) => {
    if (response.didCancel) {
      console.log('User cancelled image picker');
      setIsshow(false);
      return;
    } else if (response.error) {
      console.error('Image picker error: ', response.error);
      Alert.alert('错误', '选择图片失败：' + response.error);
      setIsshow(false);
      return;
    }

    // 兼容新版 react-native-image-picker 的返回格式
    const asset = response.assets?.[0] || response;
    const imageUri = Platform.OS === 'ios' ? asset.uri.replace('file://', '') : asset.uri;
    
    if (!imageUri) {
      Alert.alert('错误', '未获取到图片路径');
      setIsshow(false);
      return;
    }

    // 开始上传
    setUploading(true);
    const body = new FormData();
    body.append('photo', {
      uri: imageUri,
      name: `photo_${Date.now()}.png`, // 避免重名
      type: 'image/png',
    });

    fetch('https://helpingyou.top/upload.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'multipart/form-data', // 仅这里设置即可
      },
      body: body,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP 错误：${res.status}`);
        return res.json();
      })
      .then((res) => {
        console.log('上传成功:', res);
        if (res.status === 1 && res.imageuri) {
          const imageUrl = 'https://helpingyou.top/' + res.imageuri;
          // 根据 ImageKey 更新对应图片状态
          switch (ImageKey) {
            case '1':
              setUploadImage1(imageUrl);
              setSelectedImage1(imageUri);
              break;
            case '2':
              setUploadImage2(imageUrl);
              setSelectedImage2(imageUri);
              break;
            case '3':
              setUploadImage3(imageUrl);
              setSelectedImage3(imageUri);
              break;
            default:
              break;
          }
        } else {
          Alert.alert('上传失败', res.message || '服务器返回异常');
        }
      })
      .catch((e) => {
        console.error('上传失败:', e);
        Alert.alert('上传失败', '网络错误或服务器异常，请重试');
      })
      .finally(() => {
        setUploading(false);
        setIsshow(false);
      });
  };

  // ========== 切换个人/公司类型 ==========
  const cProgress = () => {
    setProgress(!Progress);
    setType(!Progress ? 2 : 1); // 同步更新 type
  };

  // ========== 注册提交逻辑（优化校验） ==========
  const ComFirmRegister = async () => {
    // 基础校验
    const udid = await getDeviceUniqueId();

    if (!name || !phone || !email || !password || !comfirmpassword || !isconfirmisService || !isconfirmLocation) {
      Alert.alert('提示', '請完善必填資料', [{ text: 'OK' }]);
      return;
    }

    if (phone.length !== 8) {
      Alert.alert('提示', '請輸入8位數字的聯絡電話', [{ text: 'OK' }]);
      return;
    }

    if (password !== comfirmpassword) {
      Alert.alert('提示', '兩次輸入的密碼不一致', [{ text: 'OK' }]);
      return;
    }

    try {
      const Register = await axios.post('Apps/Register', {
        udid: udid,
        type: type,
        name: name,
        phone: phone,
        email: email,
        password: password,
        skill: JSON.stringify(isconfirmisService),
        address: JSON.stringify(isconfirmLocation),
        reason: reason,
        workidnumber1: workidnumber1,
        workidnumber2: workidnumber2,
        workidnumber3: workidnumber3,
        selectedImage1: uploadImage1,
        selectedImage2: uploadImage2,
        selectedImage3: uploadImage3,
        certificate1: certificate1,
        certificate2: certificate2,
        certificate3: certificate3,
        registerID: registerID,
      });

      Alert.alert('', Register.data.message, [{ text: 'OK' }]);

      if (Register.data.code == '201') {
        navigation.navigate('Login');
      }
    } catch (error) {
      console.error('注册请求失败:', error);
      Alert.alert('错误', '注册失败，请检查网络或重试');
    }
  };

  // ========== 导航参数简化（抽离为函数，减少冗余） ==========
  const getNavParams = (extra = {}) => ({
    type,
    name,
    phone,
    email,
    password,
    comfirmpassword,
    reason,
    isservice: isconfirmisService,
    isLocation: isconfirmLocation,
    certificate1,
    certificate2,
    certificate3,
    workidnumber1,
    workidnumber2,
    workidnumber3,
    selectedImage1,
    selectedImage2,
    selectedImage3,
    uploadImage1,
    uploadImage2,
    uploadImage3,
    ...extra, // 扩展额外参数
  });

  // ========== 渲染部分（优化样式和交互） ==========
  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View
        style={{
          alignItems: 'center',
          backgroundColor: isShow ? '#cfcfcf' : '#ffffff',
          zIndex: 2,
          paddingBottom: 20,
        }}>
        {/* 标题 */}
        <View style={{ marginTop: 20,flexDirection:'column',justifyContent:'center',alignItems:'center' }}>
          <Text style={{ fontSize: 20, color: '#1F0B71' }}>
          歡迎註冊成為幫緊你(接單易) 師傅
          </Text>
          <Text style={{ fontSize: 20, color: '#1F0B71' }}>
          Welcome to join the family of helping you 
          </Text>
        </View>

        {/* 个人/公司切换 */}
        <View style={{ marginTop: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity
            onPress={cProgress}
            style={{
              width: 100,
              backgroundColor: !Progress ? '#FF9800' : '#eaeaea',
              height: 48,
              justifyContent: 'center',
              alignItems: 'center',
              margin: 10,
            }}>
            <Text style={{ color: !Progress ? '#ffffff' : '#010101', fontSize: 20 }}>個人</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={cProgress}
            style={{
              width: 100,
              backgroundColor: Progress ? '#FF9800' : '#eaeaea',
              height: 48,
              justifyContent: 'center',
              alignItems: 'center',
              margin: 10,
            }}>
            <Text style={{ color: Progress ? '#ffffff' : '#010101', fontSize: 20 }}>公司</Text>
          </TouchableOpacity>
        </View>

        {/* 姓名 */}
        {/* {renderFormItem(name, setName, '師傅或公司名稱')} */}
        <View>
          <Text style={{ color: 'red', fontSize: 24 }}>*</Text>
          {!Progress ? (
            <TextInput
            style={styles.formInput}
              placeholder="師傅名稱"
              value={name}
              placeholderTextColor={'#9e9e9e'}
              onChangeText={text => {
                setName(text);
              }} 
            />
          ) : (
            <TextInput
            style={styles.formInput}
              placeholder="公司名稱"
              value={name}
              placeholderTextColor={'#9e9e9e'}
              onChangeText={text => {
                setName(text);
              }}
            />

          )}
        </View>
        
        {/* 电话 */}
        {renderFormItem(phone, handlePhoneChange, '聯絡電話', false, true)}
        {/* 邮箱 */}
        {renderFormItem(email, setEmail, '電郵地址')}
        {/* 密码 */}
        {renderFormItem(password, setPassword, '登錄密碼', true)}
        {/* 确认密码 */}
        {renderFormItem(comfirmpassword, setComfirmpassword, '確認密碼', true)}

        {/* 服务类别选择 */}
        <View style={{ marginVertical: 10 }}>
          <Text style={{ color: 'red', fontSize: 24 }}>*</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => navigation.push('Service', getNavParams())}>
            <Text style={{ fontSize: 16, color: '#9e9e9e' }}>
              {isconfirmisService ? JSON.stringify(isconfirmisService) : '請選擇服務類別'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 服务地区选择 */}
        <View style={{ marginVertical: 10 }}>
          <Text style={{ color: 'red', fontSize: 24 }}>*</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() => navigation.push('Location', getNavParams())}>
            <Text style={{ fontSize: 16, color: '#9e9e9e', textAlign: 'center' }}>
              {isconfirmLocation ? JSON.stringify(isconfirmLocation) : '請選擇服務地區'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* 提示文字 */}
        <View style={{ flexDirection: 'row', alignItems: 'flex-start', width: SLIDER_WIDTH }}>
          <Text style={{ color: 'red', fontSize: 24 }}>* </Text>
          <Text style={{ color: 'red', fontSize: 16 }}>部份必須填寫</Text>
        </View>

        {/* 分割线 */}
        <View style={{ height: 1, width: SLIDER_WIDTH, backgroundColor: '#eaeaea', marginVertical: 10 }} />

        {/* 证件1 */}
        <View style={styles.certificateBox}>
          <Text style={styles.certificateTitle}>NO.1</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ marginLeft: 10, marginRight: 10 }}>
              <TouchableOpacity
                onPress={() => navigation.push('ClothingCategory', getNavParams({ certificate: 1 }))}
                style={styles.certificateSelect}>
                <Text style={{ color: '#9f9f9f', fontSize: 16 }}>
                  {certificate1 || '選擇證件類別'}
                </Text>
              </TouchableOpacity>
              <View style={styles.certificateInputBox}>
                <TextInput
                  style={{ color: '#9f9f9f', fontSize: 16 }}
                  placeholderTextColor={'#9f9f9f'}
                  placeholder="證件/證書號碼"
                  value={workidnumber1}
                  onChangeText={setworkidnumber1}
                />
              </View>
            </View>
            <View style={{ marginLeft: 10 }}>
              <TouchableOpacity
                onPress={() => {
                  setIsshow(true);
                  setImageKey('1');
                }}>
                {selectedImage1 ? (
                  <Image style={styles.certificateImage} source={{ uri: selectedImage1 }} />
                ) : (
                  <Image style={styles.certificateImage} source={require('../../img/smphoto.png')} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 证件2 */}
        <View style={styles.certificateBox}>
          <Text style={styles.certificateTitle}>NO.2</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ marginLeft: 10, marginRight: 10 }}>
              <TouchableOpacity
                onPress={() => navigation.push('ClothingCategory', getNavParams({ certificate: 2 }))}
                style={styles.certificateSelect}>
                <Text style={{ color: '#9f9f9f', fontSize: 16 }}>
                  {certificate2 || '選擇證件類別'}
                </Text>
              </TouchableOpacity>
              <View style={styles.certificateInputBox}>
                <TextInput
                  style={{ color: '#9f9f9f', fontSize: 16 }}
                  placeholderTextColor={'#9f9f9f'}
                  placeholder="證件/證書號碼"
                  value={workidnumber2}
                  onChangeText={setworkidnumber2}
                />
              </View>
            </View>
            <View style={{ marginLeft: 10 }}>
              <TouchableOpacity
                onPress={() => {
                  setIsshow(true);
                  setImageKey('2');
                }}>
                {selectedImage2 ? (
                  <Image style={styles.certificateImage} source={{ uri: selectedImage2 }} />
                ) : (
                  <Image style={styles.certificateImage} source={require('../../img/smphoto.png')} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* 证件3 */}
        <View style={styles.certificateBox}>
          <Text style={styles.certificateTitle}>NO.3</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ marginLeft: 10, marginRight: 10 }}>
              <TouchableOpacity
                onPress={() => navigation.push('ClothingCategory', getNavParams({ certificate: 3 }))}
                style={styles.certificateSelect}>
                <Text style={{ color: '#9f9f9f', fontSize: 16 }}>
                  {certificate3 || '選擇證件類別'}
                </Text>
              </TouchableOpacity>
              <View style={styles.certificateInputBox}>
                <TextInput
                  style={{ color: '#9f9f9f', fontSize: 16 }}
                  placeholderTextColor={'#9f9f9f'}
                  placeholder="證件/證書號碼"
                  value={workidnumber3}
                  onChangeText={setworkidnumber3}
                />
              </View>
            </View>
            <View style={{ marginLeft: 10 }}>
              <TouchableOpacity
                onPress={() => {
                  setIsshow(true);
                  setImageKey('3');
                }}>
                {selectedImage3 ? (
                  <Image style={styles.certificateImage} source={{ uri: selectedImage3 }} />
                ) : (
                  <Image style={styles.certificateImage} source={require('../../img/smphoto.png')} />
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>

       {/* 確認註冊 */}
       <TouchableOpacity
          onPress={() => {
            ComFirmRegister();
          }}
          style={{
            borderRadius: 10,
            width: sliderWidth - 40,
            height: 48,
            justifyContent: 'center',
            alignItems: 'center',
            // backgroundColor: '#09205d',
          }}> 
             <Image
                    style={{ width: sliderWidth - 100, height: 48, borderRadius: 40 }}
                    source={require('../../img/register.png')}
                  />
                  
          {/* <Text style={{ color: '#ffffff', fontSize: 22 }}> 註冊</Text> */}
        </TouchableOpacity>

        {/* 图片选择弹窗 */}
        {isShow && (
          <View style={styles.modalContainer}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>上載相片</Text>
              <Text style={styles.modalSubtitle}>請選擇上傳相片的方法</Text>
              <View style={styles.modalLine} />
              
              {/* 相机 */}
              <TouchableOpacity
                style={styles.modalItem}
                onPress={handleCameraLaunch}
                disabled={uploading}>
                {uploading ? (
                  <ActivityIndicator color="#2196f3" />
                ) : (
                  <Text style={{ color: '#2196f3', fontSize: 16 }}>相機</Text>
                )}
              </TouchableOpacity>
              <View style={styles.modalLine} />
              
              {/* 相册 */}
              <TouchableOpacity
                style={styles.modalItem}
                onPress={openImagePicker}
                disabled={uploading}>
                {uploading ? (
                  <ActivityIndicator color="#2196f3" />
                ) : (
                  <Text style={{ color: '#2196f3', fontSize: 16 }}>相冊</Text>
                )}
              </TouchableOpacity>
              <View style={styles.modalLine} />
              
              {/* 取消 */}
              <TouchableOpacity
                style={styles.modalItem}
                onPress={() => setIsshow(false)}
                disabled={uploading}>
                <Text style={{ color: '#2196f3', fontSize: 16 }}>取消</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
};

// ========== 样式抽离（统一管理） ==========
const styles = StyleSheet.create({
  formInput: {
    width: SLIDER_WIDTH,
    textAlign: 'center',
    height: 48,
    fontSize: 16,
    backgroundColor: '#eaeaea',
    color: '#9e9e9e',
    borderRadius: 5,
    top: -10,
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
  selectBox: {
    width: SLIDER_WIDTH,
    textAlign: 'center',
    height: 48,
    backgroundColor: '#eaeaea',
    borderRadius: 5,
    top: -10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  certificateBox: {
    width: SLIDER_WIDTH,
    height: 160,
    backgroundColor: '#f2f2f2',
    marginBottom: 20,
  },
  certificateTitle: {
    textAlign: 'center',
    marginBottom: 10,
    marginTop: 5,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9e9e9e',
  },
  certificateSelect: {
    width: SLIDER_WIDTH / 2 + 40,
    height: 48,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  certificateInputBox: {
    width: SLIDER_WIDTH / 2 + 40,
    height: 48,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  certificateImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
  },
  registerBtn: {
    borderRadius: 10,
    width: sliderWidth - 40,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#09205d',
    marginVertical: 20,
  },
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    height: Dimensions.get('window').height - 180,
    width: Dimensions.get('window').width,
    zIndex: 10,
    marginTop: 240,
  },
  modalBox: {
    backgroundColor: '#ffffff',
    width: sliderWidth - 120,
    height: 235,
    alignItems: 'center',
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: 20,
    marginTop: 22,
    fontWeight: 'bold',
    color: '#010101',
  },
  modalSubtitle: {
    marginTop: 8,
    fontSize: 16,
    marginBottom: 15,
    color: '#010101',
  },
  modalLine: {
    height: 1,
    width: 260,
    backgroundColor: '#b1b1b1',
  },
  modalItem: {
    height: 45,
    width: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default RegisterScreen;