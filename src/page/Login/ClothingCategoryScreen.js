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
import { useIsFocused } from '@react-navigation/native';
import axios from '../../component/AxiosNet';
import {
  launchImageLibrary as _launchImageLibrary,
  launchCamera as _launchCamera,
} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

import JPush from 'jpush-react-native';
import { sliderWidth } from '../../utils/style';
let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const ClothingCategoryScreen = ({ route, navigation }) => {
  const [data, setData] = useState();

  const [certificate1, setcertificate1] = useState(route.params ? route.params.certificate1 : '');
  const [certificate2, setcertificate2] = useState(route.params ? route.params.certificate2 : '');
  const [certificate3, setcertificate3] = useState(route.params ? route.params.certificate3 : '');
  const [shouldNavigate, setShouldNavigate] = useState(false);

  const [dataLoding, setDataLoding] = useState('false');
  const isFocused = useIsFocused();
  const [cartItemQTY, setCartItemQTY] = useState([]);
  async function fetchMyAPI() {
    const skill = await axios.get('Apps/Skill').catch(error => { });
    // console.log('data資料' + skill.data.data);

    if (skill) {
      setData(skill.data.data);
    }
  }

  useEffect(() => {
    setDataLoding(true);
    try {
      fetchMyAPI().then(() => setDataLoding(false));
    } catch (e) {
      console.log(e);
    }
  }, [certificate1, certificate2, certificate3, route.params?.certificate]);
  
  const handleSelect = (item) => {
    const certType = route.params?.certificate;
    if (certType == '1') {
      setcertificate1(item.name);
    } else if (certType == '2') {
      setcertificate2(item.name);
    } else if (certType == '3') {
      setcertificate3(item.name);
    }
    // 标记需要跳转
    setShouldNavigate(true);
  };
  useEffect(() => {
    if (shouldNavigate) {
      // 此时 certificate1/2/3 已更新为最新值
      navigation.push('Register', {
        type: route.params.type,
        name: route.params.name,
        phone: route.params.phone,
        email: route.params.email,
        password: route.params.password,
        comfirmpassword: route.params.comfirmpassword,
        isservice: route.params.isservice,
        isLocation: route.params.isLocation,
        reason: route.params.reason,
        workidnumber1: route.params.workidnumber1,
        workidnumber2: route.params.workidnumber2,
        workidnumber3: route.params.workidnumber3,
        selectedImage1: route.params.selectedImage1,
        selectedImage2: route.params.selectedImage2,
        selectedImage3: route.params.selectedImage3,
        uploadImage1: route.params.uploadImage1,
        uploadImage2: route.params.uploadImage2,
        uploadImage3: route.params.uploadImage3,
        certificate1: certificate1, // 最新值
        certificate2: certificate2, // 最新值
        certificate3: certificate3, // 最新值
      });
      // 重置跳转标记（避免重复跳转）
      setShouldNavigate(false);
    }
  }, [certificate1, certificate2, certificate3, shouldNavigate, navigation, route.params]);


  return (
    <>
      {dataLoding ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{ marginTop: '40%' }}
          />
        </View>
      ) : (
        <View style={{ backgroundColor: '#ffffff' }}>
          <View
            style={{
              width: sliderWidth,
              height: 30,
              backgroundColor: '#efefef',
              justifyContent: 'center',
            }}>
            <Text style={{ color: '#010101', fontSize: 16 }}> 證件類別</Text>
          </View>
          <ScrollView>
            {data ? (
              <>
                {data.map((item, index) => (
                  <>
                    <TouchableOpacity
                      onPress={() => handleSelect(item)} 
                      // onPress={() => {
                      //   if (route.params.certificate == '1') {
                      //     setcertificate1(item.name);
                      //   } else if (route.params.certificate == '2') {
                      //     setcertificate2(item.name);
                      //   } else if (route.params.certificate == '3') {
                      //     setcertificate3(item.name);
                      //   }
                      //   navigation.push('Register', {
                      //     type: route.params.type,
                      //     name: route.params.name,
                      //     phone: route.params.phone,
                      //     email: route.params.email,
                      //     password: route.params.password,
                      //     comfirmpassword: route.params.comfirmpassword,
                      //     isservice: route.params.isservice,
                      //     isLocation: route.params.isLocation,
                      //     reason: route.params.reason,
                      //     workidnumber1: route.params.workidnumber1,
                      //     workidnumber2: route.params.workidnumber2,
                      //     workidnumber3: route.params.workidnumber3,
                      //     selectedImage1: route.params.selectedImage1,
                      //     selectedImage2: route.params.selectedImage2,
                      //     selectedImage3: route.params.selectedImage3,
                      //     certificate1: certificate1,
                      //     certificate2: certificate2,
                      //     certificate3: certificate3,
                      //   });
                      // }}
                      style={{
                        width: sliderWidth,
                        height: 60,
                        backgroundColor: '#ffffff',
                        justifyContent: 'center',
                      }}>
                      <Text style={{ color: '#010101' }}> {item.name}</Text>
                    </TouchableOpacity>
                    <View
                      style={{
                        height: 1,
                        width: sliderWidth,
                        backgroundColor: '#9e9e9e',
                      }}
                    />
                  </>
                ))}
                <View style={{ height: 40 }} />
              </>
            ) : (
              <></>
            )}
          </ScrollView>
        </View>
      )}
    </>
  );
}
const styles = StyleSheet.create({
  phoneInput: {
    width: SLIDER_WIDTH,
    textAlign: 'center',
    height: 40,
    fontSize: 16,
    backgroundColor: '#eaeaea',
    color: '#9e9e9e',
    borderRadius: 5,
    marginTop: 20,
    // 可选：添加边框（输入错误时可动态改颜色）
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
});
export default ClothingCategoryScreen;
