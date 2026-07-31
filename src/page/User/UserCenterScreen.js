import React, { useEffect, useState } from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  Alert,
  ImageBackground,
} from 'react-native';
import { Icon } from 'react-native-elements';
import { fonts } from 'react-native-elements/dist/config';
import { color } from 'react-native-elements/dist/helpers';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { useIsFocused } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { sliderWidth } from '../../utils/style';
import {
  launchImageLibrary as _launchImageLibrary,
  launchCamera as _launchCamera,
} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from '../../component/AxiosNet';
// const [list, setList] = useState('');
import useJPush from '../Hooks/useJPush';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const UserCenterScreen = ({ route, navigation }) => {
  // useJPush();
  const [isShow, setIsshow] = useState(false);
  const [memberType, setmemberType] = useState('');
  const [systemsetting, setsystemsetting] = useState('');
  const [userImage, setUserImage] = useState('');
  const [userUploadImage, setUserUploadImage] = useState('');
  const [phone, setPhone] = useState('');
  const [MemberName, setMemberName] = useState('');
  const [allnumber, setAllnumber] = useState('');
  const [exp_date, setMenberexp_date] = useState('');
  const [like, setLike] = useState('');
  const [address, setAddress] = useState('');
  const [skill, setSkill] = useState('');
  const isFocused = useIsFocused();
  const [isLoading, seIsLoading] = useState(true);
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
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };
    launchCamera(options, handleResponse);
  };
  const handleResponse = response => {
    if (response.didCancel) {
      console.log('User cancelled image picker');
    } else if (response.error) {
      console.log('Image picker error: ', response.error);
    } else {
      let imageUri = response.uri || response.assets?.[0]?.uri;
      let body = new FormData();
      body.append('photo', {
        uri: imageUri,
        name: 'photo.png',
        filename: 'imageName.png',
        type: 'image/png',
      });
      body.append('Content-Type', 'image/png');
      fetch('https://helpingyou.top/upload.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data',
          otherHeader: 'foo',
        },
        body: body,
      })
        .then(res => res.json())
        .then(res => {
          // console.log("response" + JSON.stringify(res));
          if (res.status == 1) {
            setIsshow(false);
          }
          console.log('userImage' + userImage);
          setUserUploadImage('https://helpingyou.top/' + res.imageuri);
          setUserImage(imageUri);
          setIsshow(false);
        })
        .catch(e => console.log(e))
        // .done();
    }
  };
  async function fetchMyAPI() {
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const GetUser = await axios.post('Apps/GetUser', {
      uid: receive_user_id,
    });
    if (GetUser) {
      setmemberType(GetUser.data.data.level);
      setsystemsetting(GetUser.data.data.systemsetting);
      setmemberType(GetUser.data.data.level);
      setUserImage(GetUser.data.data.userImage);
      setPhone(GetUser.data.data.phone);
      setAllnumber(GetUser.data.data.allnumber);
      setLike(GetUser.data.data.like);
      setAddress(GetUser.data.data.address);
      setSkill(GetUser.data.data.skill);
      setMemberName(GetUser.data.data.name);
      setMenberexp_date(GetUser.data.data.exp_date);

      console.log(GetUser.data.data);
    }
  }
  const truncateAddress = str => {
    if (!str) {
      return '';
    } // 处理空值
    const maxLength = 10;
    return str.length > maxLength
      ? str.substring(0, maxLength) + '...  ]'
      : str;
  };
  const handleAddressPress = () => {
    if (address?.length > 10) {
      // 地址存在且长度超10字才跳转
      navigation.navigate('UserShowAddressScreen', {
        // 可选：传递地址参数到目标页面
        address: address,
      });
    } 
  };
  const handleCategoryPress = () => {
    if (skill?.length > 10) {
      // 地址存在且长度超10字才跳转
      navigation.navigate('UserShowCategoryScreen', {
        // 可选：传递地址参数到目标页面
        skill: skill,
      });
    }
  };
  const confirm = async () => {
    if (!userUploadImage) {
      Alert.alert('提示', '請上傳新圖片', [{ text: 'OK' }]);
    } else {
      var receive_user_id = await AsyncStorage.getItem('loginuid');
      const ChangeUserImage = await axios.post('Apps/ChangeUserImage', {
        uid: receive_user_id,
        userImage: userUploadImage,
      });
      Alert.alert('提示', ChangeUserImage.data.message, [{ text: 'OK' }]);
      setUserUploadImage('');
    }
  };
  useEffect(() => {
    // unsubscribe();
    seIsLoading(true);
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
        <ScrollView style={{ backgroundColor: '#ffffff' }}>
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              // marginTop: 15,
              backgroundColor: '#ffffff',
            }}>
            {systemsetting == 1 ? (
              <View style={{ flexDirection: 'row', marginTop: 10, justifyContent: 'space-evenly', width: '100%' }}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('UserAboutSystemScreen')}
                >
                  <Image
                    style={{ width: 170, height: 40, borderRadius: 20 }}
                    source={require('../../img/systemexplain.png')}
                  />
                  {/* <Text style={{ color: '#ffffff', fontSize: 16 }}>系統說明</Text> */}
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('UserChangeMonthlyplanScreen')
                  }
                >
                  <Image
                    style={{ width: 170, height: 40, borderRadius: 20 }}
                    source={require('../../img/menberplan.png')}
                  />
                  {/* <Text style={{ color: '#ffffff', fontSize: 16 }}>月費計劃</Text> */}
                </TouchableOpacity>
              </View>
            ) : (
              <View
                style={{
                  flexDirection: 'column',
                  alignItems: 'center',
                  marginTop: 15,
                  backgroundColor: '#ffffff',
                }}
              />
            )}
            {memberType == '2' && (
              <ImageBackground style={{ width: sliderWidth - 5, height: 240, marginTop: 10 }} source={require('../../img/menberbackground3.png')}
                resizeMode='stretch'
              >
                {userImage ? (
                  <View
                    style={{
                      height: 0,
                      position: 'absolute',
                      flexDirection: 'column',
                      alignItems: 'center',
                      marginLeft: 30 
                    }}
                  >
                    <Image
                      style={{
                        width: 70,
                        height: 70,
                        marginTop: 90,
                        borderRadius: 80,

                      }}
                      source={{ uri: userImage }}
                  
                    />

                    <TouchableOpacity
                      onPress={() =>  { userUploadImage ? confirm() : setIsshow(true) }}
                      style={{
                        borderRadius: 20,
                        width: 90,
                        height: 30,
                        borderColor: '#794900',
                        borderWidth: 1,
                        // backgroundColor: '#1F0B71',
                        marginTop: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ color: '#794900' }}>{userUploadImage ? '確定更改' : '上載圖片'}</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={{
                    marginTop: 90,
                    position: 'absolute', flexDirection: 'column', left: 30, alignItems: 'center'
                  }}>
                    {/* <TouchableOpacity

                      onPress={() => {
                        setIsshow(true);
                      }}> */}
                    <Image
                      style={{ width: 70, height: 70 }}
                      source={require('../../Imgmember/avatar.png')}
                    />
                    {/* </TouchableOpacity> */}
                    <TouchableOpacity
                      onPress={() => { userUploadImage ? confirm() : setIsshow(true) }}
                      style={{

                        borderRadius: 20,
                        width: 90,
                        height: 30,
                        borderColor: '#794900',
                        borderWidth: 1,
                        // backgroundColor: '#1F0B71',
                        marginTop: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ color: '#794900' }}>{userUploadImage ? '確定更改' : '上載圖片'}</Text>
                    </TouchableOpacity>
                  </View>
                )}
                <Text style={{ color: '#794900', fontSize: 24, top: 95, left: 137, fontWeight: 'bold' }}>{MemberName}</Text>
                <View style={{ flexDirection: 'row', left: 140, top: 102, alignItems: 'center' }}>
                  <Text style={{ color: '#794900', fontSize: 14, }}>聯絡電話</Text>
                  <Text style={{ color: '#794900', fontSize: 16, marginLeft: 30 }}>:</Text>
                  <Text style={{ color: '#794900', fontSize: 14, marginLeft: 8 }}>{phone}</Text>
                </View>
                <View style={{ flexDirection: 'row', left: 140, top: 102, alignItems: 'center' }}>
                  <Text style={{ color: '#794900', fontSize: 14, }}>每次報價次數</Text>
                  <Text style={{ color: '#794900', fontSize: 16, marginLeft: 3 }}>:</Text>
                  <Text style={{ color: '#794900', fontSize: 14, marginLeft: 8 }}>2次</Text>
                </View>
                {/* <ImageBackground style={{ width: sliderWidth - 40, height: 20, top: 150, alignSelf: 'center' }} opacity={0.3} source={require('../../img/menberbar3.png')} resizeMode='center' >
              </ImageBackground> */}
                <View style={{ flexDirection: 'row', marginTop: 3, top: 105, left: 208, flexDirection: 'row' }}>

                  <Text style={{ color: '#794900', fontSize: 13, fontWeight: 'bold' }}>會籍到期日: </Text>
                  <Text style={{ color: '#794900', fontSize: 13, fontWeight: 'bold' }}>{exp_date}</Text>

                </View>
              </ImageBackground>
            )}
            {memberType == '1' && (
              <ImageBackground style={{ width: sliderWidth - 5, height: 240, marginTop: 10 }} source={require('../../img/menberbackground2.png')}
                resizeMode='stretch'
              >
                {userImage ? (
                  <View
                    style={{
                      height: 0,
                      position: 'absolute',
                      flexDirection: 'column',
                      alignItems: 'center',
                      marginLeft: 30
                    }}
                  >
                    <Image
                      style={{
                        width: 70,
                        height: 70,
                        marginTop: 90,
                        borderRadius: 80,

                      }}
                      source={{ uri: userImage }}

                    />

                    <TouchableOpacity
                      onPress={() =>  { userUploadImage ? confirm() : setIsshow(true) }}
                      style={{
                        borderRadius: 20,
                        width: 90,
                        height: 30,
                        borderColor: '#794900',
                        borderWidth: 1,
                        // backgroundColor: '#1F0B71',
                        marginTop: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ color: '#794900' }}>{userUploadImage ? '確定更改' : '上載圖片'}</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={{
                    marginTop: 90,
                    position: 'absolute', flexDirection: 'column', left: 30, alignItems: 'center'
                  }}>
                    {/* <TouchableOpacity

                      onPress={() => {
                        setIsshow(true);
                      }}> */}
                    <Image
                      style={{ width: 70, height: 70 }}
                      source={require('../../Imgmember/avatar.png')}
                    />
                    {/* </TouchableOpacity> */}
                    <TouchableOpacity
                      onPress={() => { userUploadImage ? confirm() : setIsshow(true) }}
                      style={{

                        borderRadius: 20,
                        width: 90,
                        height: 30,
                        borderColor: '#794900',
                        borderWidth: 1,
                        // backgroundColor: '#1F0B71',
                        marginTop: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ color: '#794900' }}>{userUploadImage ? '確定更改' : '上載圖片'}</Text>
                    </TouchableOpacity>
                  </View>
                )}
                <Text style={{ color: '#794900', fontSize: 24, top: 95, left: 137, fontWeight: 'bold' }}>{MemberName}</Text>
                <View style={{ flexDirection: 'row', left: 140, top: 102, alignItems: 'center' }}>
                  <Text style={{ color: '#794900', fontSize: 14, }}>聯絡電話</Text>
                  <Text style={{ color: '#794900', fontSize: 16, marginLeft: 30 }}>:</Text>
                  <Text style={{ color: '#794900', fontSize: 14, marginLeft: 8 }}>{phone}</Text>
                </View>
                <View style={{ flexDirection: 'row', left: 140, top: 102, alignItems: 'center' }}>
                  <Text style={{ color: '#794900', fontSize: 14, }}>每次報價次數</Text>
                  <Text style={{ color: '#794900', fontSize: 16, marginLeft: 3 }}>:</Text>
                  <Text style={{ color: '#794900', fontSize: 14, marginLeft: 8 }}>1次</Text>
                </View>
                {/* <ImageBackground style={{ width: sliderWidth - 40, height: 20, top: 150, alignSelf: 'center' }} opacity={0.3} source={require('../../img/menberbar3.png')} resizeMode='center' >
              </ImageBackground> */}
                <View style={{ flexDirection: 'row', marginTop: 3, top: 105, left: 208, flexDirection: 'row' }}>

                  <Text style={{ color: '#794900', fontSize: 13, fontWeight: 'bold' }}>會籍到期日: </Text>
                  <Text style={{ color: '#794900', fontSize: 13, fontWeight: 'bold' }}>{exp_date}</Text>

                </View>
              </ImageBackground>
            )}

            {memberType == '0' && (
              <ImageBackground style={{ width: sliderWidth - 5, height: 240, marginTop: 10 }} source={require('../../img/menberbackground1.png')}
                resizeMode='stretch'
              >
                {userImage ? (
                  <View
                    style={{
                      height: 0,
                      position: 'absolute',
                      flexDirection: 'column',
                      alignItems: 'center',
                      marginLeft: 30
                    }}
                  >
                    <Image
                      style={{
                        width: 70,
                        height: 70,
                        marginTop: 90,
                        borderRadius: 80,

                      }}
                      source={{ uri: userImage }}

                    />

                    <TouchableOpacity
                      onPress={() => { userUploadImage ? confirm() : setIsshow(true) }}
                      style={{
                        borderRadius: 20,
                        width: 90,
                        height: 30,
                        borderColor: '#ffffff',
                        borderWidth: 1,
                        // backgroundColor: '#1F0B71',
                        marginTop: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ color: '#ffffff' }}>{userUploadImage ? '確定更改' : '上載圖片'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={{
                    marginTop: 90,
                    position: 'absolute', flexDirection: 'column', left: 30, alignItems: 'center'
                  }}>
                    {/* <TouchableOpacity

                      onPress={() => {
                        setIsshow(true);
                      }}> */}
                    <Image
                      style={{ width: 70, height: 70 }}
                      source={require('../../Imgmember/avatar.png')}
                    />
                    {/* </TouchableOpacity> */}
                    <TouchableOpacity
                      onPress={() => { userUploadImage ? confirm() : setIsshow(true) }}
                      style={{

                        borderRadius: 20,
                        width: 90,
                        height: 30,
                        borderColor: '#ffffff',
                        borderWidth: 1,
                        // backgroundColor: '#1F0B71',
                        marginTop: 5,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ color: '#ffffff' }}>{userUploadImage ? '確定更改' : '上載圖片'}</Text>
                    </TouchableOpacity>
                  </View>

                )}
                <Text style={{ color: '#ffffff', fontSize: 24, top: 95, left: 137, fontWeight: 'bold' }}>{MemberName}</Text>
                <View style={{ flexDirection: 'row', left: 140, top: 102, alignItems: 'center' }}>
                  <Text style={{ color: '#ffffff', fontSize: 14, }}>聯絡電話</Text>
                  <Text style={{ color: '#ffffff', fontSize: 16, marginLeft: 30 }}>:</Text>
                  <Text style={{ color: '#ffffff', fontSize: 14, marginLeft: 8 }}>{phone}</Text>
                </View>
                <View style={{ flexDirection: 'row', left: 140, top: 102, alignItems: 'center' }}>
                  <Text style={{ color: '#ffffff', fontSize: 14, }}>每次報價次數</Text>
                  <Text style={{ color: '#ffffff', fontSize: 16, marginLeft: 3 }}>:</Text>
                  <Text style={{ color: '#ffffff', fontSize: 14, marginLeft: 8 }}>0次</Text>
                </View>
                {/* <ImageBackground style={{ width: sliderWidth - 40, height: 20, top: 150, alignSelf: 'center' }} opacity={0.3} source={require('../../img/menberbar3.png')} resizeMode='center' >
              </ImageBackground> */}
                {/* <View style={{ flexDirection: 'row', marginTop: 3, top: 115, left: 208, flexDirection: 'row' }}>

                  <Text style={{ color: '#794900', fontSize: 13, fontWeight: 'bold' }}>會籍到期日: </Text>
                  <Text style={{ color: '#794900', fontSize: 13, fontWeight: 'bold' }}>{exp_date}</Text>

                </View> */}
              </ImageBackground>
            )}
            {/* <Image
              style={{ width: sliderWidth, height: 220 }}
              source={require('../../Imgmember/background.png')}
            /> */}
            {/* {userImage ? (
              <TouchableOpacity
                style={{
                  height: 0,
                  position: 'absolute',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
                onPress={() => {
                  setIsshow(true);
                }}>
                <Image
                  style={{
                    width: 100,
                    height: 100,
                    marginTop: 100,
                    borderRadius: 80,
                  }}
                  source={{ uri: userImage }}
                  onPress={() => {
                    setIsshow(true);
                  }}
                />
                <TouchableOpacity
                  onPress={() => confirm()}
                  style={{
                    borderRadius: 20,
                    width: 90,
                    height: 30,
                    backgroundColor: '#1F0B71',
                    marginTop: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text style={{ color: '#ffffff' }}>上載圖片</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={{ position: 'absolute' }}
                onPress={() => {
                  setIsshow(true);
                }}>
                <Image
                  style={{ width: 100, height: 100, marginTop: 100 }}
                  source={require('../../Imgmember/avatar.png')}
                />
              </TouchableOpacity>
            )} */}

            {isShow ? (
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  height: Dimensions.get('window').height - 250,
                  width: Dimensions.get('window').width,
                  zIndex: 10,
                }}>
                <View
                  style={{
                    backgroundColor: '#ffffff',
                    width: sliderWidth - 120,
                    height: 235,
                    alignItems: 'center',
                    borderRadius: 10,
                  }}>
                  <Text
                    style={{ fontSize: 20, marginTop: 22, fontWeight: 'bold',color:'#010101' }}>
                    上載相片
                  </Text>
                  <Text style={{ marginTop: 8, fontSize: 16, marginBottom: 15,color:'#010101' }}>
                    請選擇上傳相片的方法
                  </Text>
                  <View
                    style={{
                      height: 1,
                      width: 260,
                      backgroundColor: '#b1b1b1',
                    }}
                  />
                  <TouchableOpacity
                    style={{
                      height: 45,
                      width: 260,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onPress={() => handleCameraLaunch()}>
                    <Text style={{ color: '#2196f3', fontSize: 16 }}>相機</Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      height: 1,
                      width: 260,
                      backgroundColor: '#b1b1b1',
                    }}
                  />
                  <TouchableOpacity
                    style={{
                      height: 45,
                      width: 260,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onPress={() => openImagePicker()}>
                    <Text style={{ color: '#2196f3', fontSize: 16 }}>相冊</Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      height: 1,
                      width: 260,
                      backgroundColor: '#b1b1b1',
                    }}
                  />
                  <TouchableOpacity
                    style={{
                      height: 50,
                      width: 260,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                    onPress={() => setIsshow(false)}>
                    <Text style={{ color: '#2196f3', fontSize: 16 }}>取消</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ) : (
              <></>
            )}
            {/* {systemsetting == 1 ? (
              <View
                style={{
                  flexDirection: 'column',
                  position: 'absolute',
                  marginTop: 240,
                }}>
                {memberType == 2 ? (
                  <>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginLeft: 20,
                        marginBottom: 5,
                      }}>
                      <Image
                       
                        style={{ width: 48, height: 28 }}
                        source={require('../../img/level2.png')}
                      />
                      <Text style={{ marginLeft: 3, fontSize: 18 }}>
                        {MemberName}
                      </Text>
                    </View>
                    <Image
                      style={{ width: sliderWidth, height: 5 }}
                     
                      source={require('../../Imgmember/goldenbanner.png')}
                    />
                  </>
                ) : (
                  <></>
                )}
                {memberType == 1 ? (
                  <>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginLeft: 20,
                        marginBottom: 5,
                      }}>
                      <Image
                   
                        style={{ width: 48, height: 28 }}
                        source={require('../../img/level1.png')}
                      />
                      <Text style={{ marginLeft: 3, fontSize: 18 }}>
                        {MemberName}
                      </Text>
                    </View>
                    <Image
                      style={{ width: sliderWidth, height: 5 }}
                      source={require('../../Imgmember/goldenbanner.png')}
                    />
                  </>
                ) : (
                  <></>
                )}
                {memberType == 0 ? (
                  <>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginLeft: 20,
                        marginBottom: 5,
                      }}>
                      <Image
                        style={{ width: 48, height: 28 }}
                        source={require('../../img/level0.png')}
                      />
                      <Text style={{ marginLeft: 3, fontSize: 18 }}>
                        {MemberName}
                      </Text>
                    </View>
                    <Image
                      style={{ width: sliderWidth, height: 5 }}
                      source={require('../../Imgmember/goldenbanner.png')}
                  
                    />
                  </>
                ) : (
                  <></>
                )}
              </View>
            ) : (
              <></>
            )} */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 10,
              }}>
              <TouchableOpacity
                onPress={() => navigation.navigate('UserChangePasswordScreen')}
                style={{
                  width: 120,
                  height: 40,
                  borderWidth: 1,
                  borderColor: '#dda801',
                  borderRadius: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                }}>
                <Text style={{ color: '#dda801', fontSize: 18 }}>更改密碼</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('UserServiceScreen')}
                style={{
                  width: 120,
                  height: 40,
                  borderWidth: 1,
                  borderColor: '#dda801',
                  borderRadius: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                }}>
                <Text style={{ color: '#dda801', fontSize: 18 }}>
                  更改服務類別
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('UserLocationScreen')}
                style={{
                  width: 120,
                  height: 40,
                  borderWidth: 1,
                  borderColor: '#dda801',
                  borderRadius: 10,
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 5,
                }}>
                <Text style={{ color: '#dda801', fontSize: 18 }}>
                  更改服務地區
                </Text>
              </TouchableOpacity>
            </View>
            <View style={{ width: sliderWidth - 40 }}>
              {/* {systemsetting == 1 ? (
                <>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      margin: 10,
                    }}>
                      <View style={{flexDirection:'row',alignItems:'center'}}>
                    <Image style={{ width: 20, height: 20,marginRight:6 }} source={require('../../img/setting1.png')}></Image>
                    <Text style={{fontSize: 18}}>會籍</Text>
                    </View>
                    <Text style={{fontSize: 18}}>{MemberName}</Text>
                  </View>

                  <View
                    style={{
                      height: 2,
                      backgroundColor: '#d9d9d9',
                      width: sliderWidth - 40,
                      alignSelf: 'center',
                    }}
                  />
                </>
              ) : (
                <></>
              )} */}
              {/* <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                }}>
                <Text style={{fontSize: 18}}>手機號碼</Text>
                <Text style={{fontSize: 18}}>{phone}</Text>
              </View> */}

              {/* <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                }}>
                <Text style={{fontSize: 18}}>每日報價上限</Text>
                <Text style={{fontSize: 18}}>{allnumber}</Text>
              </View> */}

              {/* <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              /> */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting1.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>讚好數量</Text>
                </View>
                <Text style={{ fontSize: 18,color:'#010101'  }}>{like > 0 ? like : 0}</Text>
              </View>

              {/* <View style={{ height: 2, backgroundColor: '#d9d9d9', width: sliderWidth - 40, alignSelf: 'center' }}></View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: 10 }}>
            <Text style={{ fontSize: 18 }}>現有鑽石數量:</Text>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image style={{ width: 28, height: 28, marginRight: 10 }} source={require('../../img/diamond.png')}></Image>
              <Text style={{ fontSize: 18 }}>9</Text>
            </View>

          </View> */}
              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting2.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101' }}>服務區域</Text>
                </View>
                {address?.length > 10 ? (
                  <TouchableOpacity onPress={handleAddressPress}>
                    <Text
                      style={{
                        fontSize: 18,
                        color:'#010101' 
                        // color: '#1F0B71', // 用颜色提示可点击（可选）
                        // textDecorationLine: 'underline' // 加下划线提示可点击（可选）
                      }}>
                      {truncateAddress(address)}
                    </Text>
                  </TouchableOpacity>
                ) : (
                  // 地址未超10字：仅显示普通文本（不可点击）
                  <Text style={{ fontSize: 18 }}>{truncateAddress(address)}</Text>
                )}
              </View>
              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting3.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>服務類別</Text>
                </View>
                {skill?.length > 10 ? (
                  <TouchableOpacity onPress={handleCategoryPress}>
                    <Text
                      style={{
                        fontSize: 18,
                        color:'#010101' 
                        // color: '#1F0B71', // 用颜色提示可点击（可选）
                        // textDecorationLine: 'underline' // 加下划线提示可点击（可选）
                      }}>
                      {truncateAddress(skill)}
                    </Text>
                  </TouchableOpacity>
                ) : (
                  // 地址未超10字：仅显示普通文本（不可点击）
                  <Text style={{ fontSize: 18 }}>{truncateAddress(skill)}</Text>
                )}
              </View>
              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('UserUploadScreen')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting4.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101' }}>證件審核申請</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>上傳（新服務範疇）</Text>
                  <FontAwesome
                    style={{ fontSize: 28, marginLeft: 5,color:'#010101'  }}
                    name="angle-right"
                  />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('UserSelfScreen')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting5.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>自我簡介</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>更新</Text>
                  <FontAwesome
                    style={{ fontSize: 28, marginLeft: 5,color:'#010101'  }}
                    name="angle-right"
                  />
                </View>
              </TouchableOpacity>

              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              <TouchableOpacity
                onPress={() => navigation.navigate('UserMessageScreen')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting6.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>自動留言</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>更新</Text>
                  <FontAwesome
                    style={{ fontSize: 28, marginLeft: 5,color:'#010101'  }}
                    name="angle-right"
                  />
                </View>
              </TouchableOpacity>

              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />
              {/* <View style={{ flexDirection: 'row', margin: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 18 }}>代理項目</Text>
            <Image style={{ width: 28, height: 28, marginLeft: 5 }} source={require('../../Imgmember/itemrt.png')}></Image>
          </View> */}
              {/* <Text style={{ marginLeft: 10 }}>暫時沒有代理權，申請方法請瀏覽（月費計劃）。 </Text>
          <View style={{ height: 2, backgroundColor: '#d9d9d9', width: sliderWidth - 40, alignSelf: 'center' }}></View> */}
              {/* <View style={{ flexDirection: 'row', margin: 10, alignItems: 'center' }}>
            <Text style={{ fontSize: 18 }}>優先項目</Text>
            <Image style={{ width: 28, height: 28, marginLeft: 5 }} source={require('../../Imgmember/itemrt.png')}></Image>
          </View> */}
              {/* <Text style={{ marginLeft: 10 }}>暫時沒有代理權，申請方法請瀏覽（月費計劃）。 </Text> */}
              {/* <View style={{ height: 2, backgroundColor: '#d9d9d9', width: sliderWidth - 40, alignSelf: 'center' }}></View> */}
              <TouchableOpacity
                onPress={() => navigation.navigate('UserWorksScreen')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting7.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>作品展示</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>更新</Text>
                  <FontAwesome
                    style={{ fontSize: 28, marginLeft: 5,color:'#010101'  }}
                    name="angle-right"
                  />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                }}
              />

              <TouchableOpacity
                onPress={() => navigation.navigate('UserCommentScreen')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  margin: 10,
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image style={{ width: 20, height: 20, marginRight: 6 }} source={require('../../img/setting8.png')}></Image>
                  <Text style={{ fontSize: 18,color:'#010101'  }}>查看全部評論</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 18,color:'#010101'  }} />
                  <FontAwesome
                    style={{ fontSize: 28, marginLeft: 5,color:'#010101' }}
                    name="angle-right"
                  />
                </View>
              </TouchableOpacity>
              <View
                style={{
                  height: 2,
                  backgroundColor: '#d9d9d9',
                  width: sliderWidth - 40,
                  alignSelf: 'center',
                  marginBottom: 20,
                }}
              />
            </View>
          </View>
        </ScrollView >
      )}
    </>
  );
};

export default UserCenterScreen;
