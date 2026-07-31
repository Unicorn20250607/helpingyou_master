import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableHighlight,
  Image,
  Platform,
  StatusBar,
  Alert,
  SafeAreaView,
  TouchableOpacity,
  Linking,
  Dimensions,
  ScrollView,
  TextInput,

} from 'react-native';
import axios from '../../component/AxiosNet';

import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
//import * as i18n from '../../i18n/i18n';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import EIcon from 'react-native-vector-icons/EvilIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import { uri } from '@env';
import { Input } from 'react-native-elements';

import { sliderWidth } from '../../utils/style';
import { launchImageLibrary as _launchImageLibrary, launchCamera as _launchCamera } from 'react-native-image-picker';
let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const UserChangePasswordScreen = ({ route, navigation }) => {
  const SLIDER_HEIGHT = Dimensions.get('window').height;
  const SLIDER_WIDTH = Dimensions.get('window').width - 40;
  const windowWidth = Dimensions.get('window').width
  const [isShow, setIsshow] = useState(false);
  const [ImageKey, setImageKey] = useState(false);
  const [selectedImage1, setSelectedImage1] = useState(route.params ? route.params.selectedImage1 : '');
  const [selectedImage2, setSelectedImage2] = useState(route.params ? route.params.selectedImage2 : '');
  const [selectedImage3, setSelectedImage3] = useState(route.params ? route.params.selectedImage3 : '');
  const [uploadImage1, setUploadImage1] = useState(route.params ? route.params.uploadImage1 : '');
  const [uploadImage2, setUploadImage2] = useState(route.params ? route.params.uploadImage2 : '');
  const [uploadImage3, setUploadImage3] = useState(route.params ? route.params.uploadImage3 : '');
  const [certificate1, setcertificate1] = useState(route.params ? route.params.certificate1 : '');
  const [certificate2, setcertificate2] = useState(route.params ? route.params.certificate2 : '');
  const [certificate3, setcertificate3] = useState(route.params ? route.params.certificate3 : '');
  const [workidnumber1, setworkidnumber1] = useState(route.params ? route.params.workidnumber1 : '');
  const [workidnumber2, setworkidnumber2] = useState(route.params ? route.params.workidnumber2 : '');
  const [workidnumber3, setworkidnumber3] = useState(route.params ? route.params.workidnumber3 : '');
  const isFocused = useIsFocused();
  console.log('data資料' + JSON.stringify(route));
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
      selectionLimit: 1,
      maxHeight: 2000,
      maxWidth: 2000,
    };
    launchCamera(options, handleResponse);
  };
  const handleResponse = (response) => {

    if (response.didCancel) {
      console.log('User cancelled image picker');

    } else if (response.error) {
      console.log('Image picker error: ', response.error);
    } else {
      let imageUri = response.uri || response.assets?.[0]?.uri;
      let body = new FormData();
      body.append('photo', { uri: imageUri, name: 'photo.png', filename: 'imageName.png', type: 'image/png' });
      body.append('Content-Type', 'image/png');
      fetch('https://helpingyou.top/upload.php', {
        method: 'POST', headers: {
          "Content-Type": "multipart/form-data",
          "otherHeader": "foo",
        }, body: body
      })
        .then((res) => res.json())
        .then((res) => {
          // console.log("response" + JSON.stringify(res));
          if (res.status == 1) {
            setIsshow(false)
          }
          if (ImageKey == '1') {
            setUploadImage1("https://helpingyou.top/" + res.imageuri)
            setSelectedImage1(imageUri);
          } else if (ImageKey == '2') {
            setUploadImage2("https://helpingyou.top/" + res.imageuri)
            setSelectedImage2(imageUri);
          } else if (ImageKey == '3') {
            setUploadImage3("https://helpingyou.top/" + res.imageuri)
            setSelectedImage3(imageUri);
          }
          setIsshow(false)
        })
        .catch((e) => console.log(e))
        // .done()
    }
  };

  async function fetchMyAPI() {
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const GetCertificate = await axios.post('Apps/GetCertificate', {
      uid: receive_user_id,
    })

    // console.log('GetMessage' + GetMessage.data.data)
    // if (GetCertificate.data.data.image1) {
    //   setSelectedImage1(GetCertificate.data.data.image1);
    // }
    // if (GetCertificate.data.data.image2) {
    //   setSelectedImage2(GetCertificate.data.data.image2);
    // }
    // if (GetCertificate.data.data.image3) {
    //   setSelectedImage3(GetCertificate.data.data.image3);
    // }
    // if (GetCertificate.data.data.certificate1) {
    //   setcertificate1(GetCertificate.data.data.certificate1);
    // }
    // if (GetCertificate.data.data.certificate2) {
    //   setcertificate2(GetCertificate.data.data.certificate2);
    // }
    // if (GetCertificate.data.data.certificate3) {
    //   setcertificate3(GetCertificate.data.data.certificate3);
    // }
    // if (GetCertificate.data.data.workidnumber1) {
    //   setworkidnumber1(GetCertificate.data.data.workidnumber1);
    // }
    // if (GetCertificate.data.data.workidnumber2) {
    //   setworkidnumber2(GetCertificate.data.data.workidnumber2);
    // }
    // if (GetCertificate.data.data.workidnumber3) {
    //   setworkidnumber3(GetCertificate.data.data.workidnumber3);
    // }

  }

  const confirm = async () => {
    var receive_user_id = await AsyncStorage.getItem('loginuid');

    console.log('receive_user_id' + receive_user_id);
    const ChangeCertificate = await axios.post('Apps/ChangeCertificate', {
      uid: receive_user_id,
      selectedImage1: uploadImage1,
      selectedImage2: uploadImage2,
      selectedImage3: uploadImage3,
      certificate1: certificate1,
      certificate2: certificate2,
      certificate3: certificate3,
      workidnumber1: workidnumber1,
      workidnumber2: workidnumber2,
      workidnumber3: workidnumber3,
    })

    Alert.alert('提示', ChangeCertificate.data.message, [
      { text: 'OK' },
    ]);
  };
  useEffect(() => {

    try {
      fetchMyAPI();
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);
  return (
    <View style={{ backgroundColor: '#ffffff', height: SLIDER_HEIGHT }}>
      <ScrollView style={{ backgroundColor: '#ffffff' }}>
        <View style={{ flex: 1, flexDirection: 'column', alignItems: 'center', marginTop: 15, width: windowWidth, height: SLIDER_HEIGHT - 180 }}>
          <View style={{ width: windowWidth, alignItems: 'center', justifyContent: 'center', }}>
            <Text style={{ fontSize: 20, margin: 10,color:'#010101' }}>上傳證件或證書</Text>

            <View style={{ width: SLIDER_WIDTH, height: 160, backgroundColor: '#f2f2f2', marginBottom: 20 }}>
              <Text style={{ textAlign: 'center', marginBottom: 10, marginTop: 5, fontSize: 16, fontWeight: 'bold',color:'#9f9f9f' }}>NO.1</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ marginLeft: 10, marginRight: 10 }}>
                  <TouchableOpacity
                    onPress={() => navigation.push('UserClothingCategoryScreen', {
                      workidnumber1: workidnumber1,
                      workidnumber2: workidnumber2,
                      workidnumber3: workidnumber3,
                      selectedImage1: selectedImage1,
                      selectedImage2: selectedImage2,
                      selectedImage3: selectedImage3,
                      uploadImage1: uploadImage1,
                      uploadImage2: uploadImage2,
                      uploadImage3: uploadImage3,
                      certificate: 1,
                      certificate1: route.params ? route.params.certificate1 : '',
                      certificate2: route.params ? route.params.certificate2 : '',
                      certificate3: route.params ? route.params.certificate3 : '',
                    })}
                    style={{ width: SLIDER_WIDTH / 2 + 40, height: 50, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', borderRadius: 8 }}><Text style={{ color: '#9f9f9f', fontSize: 16 }}>
                      {certificate1 ? certificate1 : '選擇證件類別'}
                    </Text></TouchableOpacity>
                  <View style={{ width: SLIDER_WIDTH / 2 + 40, height: 50, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', borderRadius: 8, marginTop: 10 }}>
                    <TextInput style={{ color: '#9f9f9f', fontSize: 16 }} placeholderTextColor={'#9f9f9f'} placeholder='證件/證書號碼'
                      value={workidnumber1}
                      onChangeText={text => {
                        setworkidnumber1(text);
                      }}
                    ></TextInput>
                  </View>
                </View>
                <View style={{ marginLeft: 10 }}>
                  {(selectedImage1) ? (
                    <TouchableOpacity onPress={() => {
                      setIsshow(true);
                      setImageKey(1);
                    }}><Image style={{ width: 90, height: 90, borderRadius: 10 }} source={{ uri: selectedImage1 }}></Image></TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => {
                      setIsshow(true);
                      setImageKey(1);
                    }}><Image style={{ width: 90, height: 90, borderRadius: 10 }} source={require('../../img/smphoto.png')} ></Image></TouchableOpacity>
                  )}
                </View>
              </View>
            </View>

            <View style={{ width: SLIDER_WIDTH, height: 160, backgroundColor: '#f2f2f2', marginBottom: 20 }}>
              <Text style={{ textAlign: 'center', marginBottom: 10, marginTop: 5, fontSize: 16, fontWeight: 'bold',color:'#9f9f9f' }}>NO.2</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ marginLeft: 10, marginRight: 10 }}>
                  <TouchableOpacity
                    onPress={() => navigation.push('UserClothingCategoryScreen', {

                      workidnumber1: workidnumber1,
                      workidnumber2: workidnumber2,
                      workidnumber3: workidnumber3,
                      selectedImage1: selectedImage1,
                      selectedImage2: selectedImage2,
                      selectedImage3: selectedImage3,
                      certificate1: route.params ? route.params.certificate1 : '',
                      certificate2: route.params ? route.params.certificate2 : '',
                      certificate3: route.params ? route.params.certificate3 : '',
                      certificate: 2,
                    })}

                    style={{ width: SLIDER_WIDTH / 2 + 40, height: 50, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', borderRadius: 8 }}>
                    <Text style={{ color: '#9f9f9f', fontSize: 16 }}>{certificate2 ? certificate2 : '選擇證件類別'}</Text>
                  </TouchableOpacity>
                  <View style={{ width: SLIDER_WIDTH / 2 + 40, height: 50, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', borderRadius: 8, marginTop: 10 }}>
                    <TextInput style={{ color: '#9f9f9f', fontSize: 16 }} placeholderTextColor={'#9f9f9f'} placeholder='證件/證書號碼'

                      value={workidnumber2}
                      onChangeText={text => {
                        setworkidnumber2(text);
                      }}></TextInput>
                  </View>
                </View>
                <View style={{ marginLeft: 10 }}>
                  {(selectedImage2) ? (
                    <TouchableOpacity onPress={() => {
                      setIsshow(true);
                      setImageKey(2);
                    }}><Image style={{ width: 90, height: 90, borderRadius: 10 }} source={{ uri: selectedImage2 }}></Image></TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => {
                      setIsshow(true);
                      setImageKey(2);
                    }}><Image style={{ width: 90, height: 90, borderRadius: 10 }} source={require('../../img/smphoto.png')}></Image></TouchableOpacity>
                  )}
                </View>
              </View>
            </View>

            <View style={{ width: SLIDER_WIDTH, height: 160, backgroundColor: '#f2f2f2', marginBottom: 20 }}>
              <Text style={{ textAlign: 'center', marginBottom: 10, marginTop: 5, fontSize: 16, fontWeight: 'bold',color:'#9f9f9f' }}>NO.3</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ marginLeft: 10, marginRight: 10 }}>
                  <TouchableOpacity
                    onPress={() => navigation.push('UserClothingCategoryScreen', {

                      workidnumber1: workidnumber1,
                      workidnumber2: workidnumber2,
                      workidnumber3: workidnumber3,
                      selectedImage1: selectedImage1,
                      selectedImage2: selectedImage2,
                      selectedImage3: selectedImage3,
                      certificate1: route.params ? route.params.certificate1 : '',
                      certificate2: route.params ? route.params.certificate2 : '',
                      certificate3: route.params ? route.params.certificate3 : '',
                      certificate: 3,
                    })}
                    style={{ width: SLIDER_WIDTH / 2 + 40, height: 50, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', borderRadius: 8 }}>
                    <Text style={{ color: '#9f9f9f', fontSize: 16 }}>{certificate3 ? certificate3 : '選擇證件類別'}</Text>
                  </TouchableOpacity>
                  <View style={{ width: SLIDER_WIDTH / 2 + 40, height: 50, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center', borderRadius: 8, marginTop: 10 }}>
                    <TextInput style={{ color: '#9f9f9f', fontSize: 16 }}

                      placeholderTextColor={'#9f9f9f'} placeholder='證件/證書號碼'
                      value={workidnumber3}
                      onChangeText={text => {
                        setworkidnumber3(text);
                      }}></TextInput>
                  </View>
                </View>
                <View style={{ marginLeft: 10 }}>
                  {(selectedImage3) ? (
                    <TouchableOpacity onPress={() => {
                      setIsshow(true);
                      setImageKey(3);
                    }}><Image style={{ width: 90, height: 90, borderRadius: 10 }} source={{ uri: selectedImage3 }}></Image></TouchableOpacity>
                  ) : (
                    <TouchableOpacity onPress={() => {
                      setIsshow(true);
                      setImageKey(3);
                    }}><Image style={{ width: 90, height: 90, borderRadius: 10 }} source={require('../../img/smphoto.png')}></Image></TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
            {isShow ? (
              <View style={{
                justifyContent: 'center',
                alignItems: 'center',
                position: 'absolute',
                height: Dimensions.get('window').height + 300,
                width: Dimensions.get('window').width,
                zIndex: 10
              }}>
                <View style={{ backgroundColor: '#ffffff', width: sliderWidth - 120, height: 235, alignItems: 'center', borderRadius: 10 }} >
                  <Text style={{ fontSize: 20, marginTop: 22, fontWeight: 'bold',color:'#010101' }}>上載相片</Text>
                  <Text style={{ marginTop: 8, fontSize: 16, marginBottom: 15,color:'#010101'  }}>請選擇上傳相片的方法</Text>
                  <View style={{ height: 1, width: 260, backgroundColor: '#b1b1b1' }}></View>
                  <TouchableOpacity style={{ height: 45, width: 260, alignItems: 'center', justifyContent: 'center' }} onPress={() => handleCameraLaunch(ImageKey)}><Text style={{ color: '#2196f3', fontSize: 16, }}>相機</Text></TouchableOpacity>
                  <View style={{ height: 1, width: 260, backgroundColor: '#b1b1b1' }}></View>
                  <TouchableOpacity style={{ height: 45, width: 260, alignItems: 'center', justifyContent: 'center' }} onPress={() => openImagePicker(ImageKey)}><Text style={{ color: '#2196f3', fontSize: 16 }}>相冊</Text></TouchableOpacity>
                  <View style={{ height: 1, width: 260, backgroundColor: '#b1b1b1' }}></View>
                  <TouchableOpacity style={{ height: 50, width: 260, alignItems: 'center', justifyContent: 'center' }} onPress={() => setIsshow(false)}><Text style={{ color: '#2196f3', fontSize: 16 }}>取消</Text></TouchableOpacity>
                </View>
              </View>
            ) : (<></>)
            }

            {/* <View style={{ backgroundColor: '#f3f3f3', width: '94%', height: 160, padding: 10, margin: 15 }}>
            <Text style={{ textAlign: 'center',fontSize:16 }}>NO.1</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
              <View style={{ flexDirection: 'column' }}>
                <TouchableOpacity style={{ width: 180, height: 40, borderRadius: 10, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{fontSize:16,color:'#9f9f9f'}}>選擇證件類別</Text>
                </TouchableOpacity>
                <View style={{ marginTop: 10, width: 180, height: 40, borderRadius: 10, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }} >
                  <TextInput style={{fontSize:16,color:'#9f9f9f'}} placeholderTextColor={'#9f9f9f'} placeholder='證件/證書編號'></TextInput>
                </View>
              </View>
              <View>
                <Image style={{ width: 100, height: 100, marginLeft: 5 }} source={require('../../Imgmember/photo.png')}></Image>
              </View>
            </View>
          </View> */}
            {/* <View style={{ backgroundColor: '#f3f3f3', width: '94%', height: 160, padding: 10, margin: 15 }}>
            <Text style={{ textAlign: 'center',fontSize:16 }}>NO.2</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
              <View style={{ flexDirection: 'column' }}>
                <TouchableOpacity style={{ width: 180, height: 40, borderRadius: 10, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{fontSize:16,color:'#9f9f9f'}} >選擇證件類別</Text>
                </TouchableOpacity>
                <View style={{ marginTop: 10, width: 180, height: 40, borderRadius: 10, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }} >
                  <TextInput style={{fontSize:16,color:'#9f9f9f'}} placeholderTextColor={'#9f9f9f'} placeholder='證件/證書編號'></TextInput>
                </View>
              </View>
              <View>
                <Image style={{ width: 100, height: 100, marginLeft: 5 }} source={require('../../Imgmember/photo.png')}></Image>
              </View>
            </View>
          </View> */}
            {/* <View style={{ backgroundColor: '#f3f3f3', width: '94%', height: 160, padding: 10, margin: 15 }}>
            <Text style={{ textAlign: 'center',fontSize:16 }}>NO.3</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' }}>
              <View style={{ flexDirection: 'column' }}>
                <TouchableOpacity style={{ width: 180, height: 40, borderRadius: 10, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{fontSize:16,color:'#9f9f9f'}}>選擇證件類別</Text>
                </TouchableOpacity>
                <View style={{ marginTop: 10, width: 180, height: 40, borderRadius: 10, backgroundColor: '#ffffff', justifyContent: 'center', alignItems: 'center' }} >
                  <TextInput style={{fontSize:16,color:'#9f9f9f'}} placeholderTextColor={'#9f9f9f'} placeholder='證件/證書編號'></TextInput>
                </View>
              </View>
              <View>
                <Image style={{ width: 100, height: 100, marginLeft: 5 }} source={require('../../Imgmember/photo.png')}></Image>
              </View>
            </View>
          </View> */}
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', width: sliderWidth, padding: 10 }}>
            <Image style={{ width: 24, height: 24 }} source={require('../../Imgmember/alert.png')}></Image>
            <Text style={{ color: 'red', fontSize: 16 }}>有關更變申請審批需時三個工作天</Text>
          </View>
        </View>
        <View style={{
            flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'center',
            margin:20
          }}>
            <TouchableOpacity onPress={() => confirm()} style={{ width: '50%', height: 40, backgroundColor: '#1F0B71', borderRadius: 10, alignItems: 'center', marginTop: SLIDER_HEIGHT, justifyContent: 'center', position: 'absolute', flexDirection: 'column-reverse', }}>
              <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', }}>提交變更申請</Text>
            </TouchableOpacity>
          </View>
      </ScrollView>
    </View>
  );
};
export default UserChangePasswordScreen;
