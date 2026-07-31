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
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
import { sliderWidth } from '../../utils/style';
const SLIDER_HEIGHT = Dimensions.get('window').height;
const ForgetpasswordScreen = ({ route, navigation }) => {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [rand, setRand] = useState('');
  const [password, setPassword] = useState('');

  const SendEmail = async url => {
    if (!email) {
      Alert.alert('提示', '請輸入有效電郵地址', [{ text: 'OK' }]);
    } else {
      const forgetpassword = await axios.post('Apps/forgetpassword', {
        email: email,
        phone,
        phone,
      });
      console.log(forgetpassword.data.msg);

      Alert.alert('提示', forgetpassword.data.msg, [{ text: 'OK' }]);
    }
  };

  const Changeforgetpassword = async url => {
    if (!email || !phone || !rand || !password) {
      Alert.alert('提示', '請完善資料', [{ text: 'OK' }]);
    } else {
      const forgetpassword = await axios.post('Apps/Changeforgetpassword', {
        email: email,
        phone: phone,
        rand: rand,
        password: password,
      });
      Alert.alert('提示', forgetpassword.data.msg, [{ text: 'OK' }]);
      if (forgetpassword.data.code == '200') {
        setTimeout(() => {
          navigation.navigate('登入');
        }, 1200);
      }
    }
  };

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#ffffff',
          width: sliderWidth,
          height: SLIDER_HEIGHT,
        }}>
        <View style={{ alignItems: 'center', marginBottom: 8, }}>
          <Image
            style={{ width: 180, height: 180 }}
            resizeMode="contain"
            source={require('../../img/lock.png')}
          />
          <Text
            style={{
              textAlign: 'center',
              marginBottom: 3,
              color: '#1F0B71',
              fontSize: 18,
              width: sliderWidth - 80,
            }}>
            請輸入你註冊時使用的電話號碼及郵箱地址，我們會將驗證碼發送給你。
          </Text>
          <View
            style={{
              width: sliderWidth - 80,
              height: 1,
              backgroundColor: '#1F0B71',
            }}
          />
          <View
            style={{
              backgroundColor: '#eaeaea',
              marginTop: 20,
              width: sliderWidth - 80,
              borderRadius: 10,
            }}>
            <TextInput
              value={phone}
              onChangeText={text => {
                setPhone(text);
              }}
              placeholder="電話號碼"
              style={{ height: 48, textAlign: 'center', fontSize: 18, color: '#9e9e9e' }}
              placeholderTextColor={'#9e9e9e'}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 10,
            }}>
            <View
              style={{
                backgroundColor: '#eaeaea',
                width: sliderWidth - 180,
                borderRadius: 10,
              }}>
              <TextInput
                value={email}
                onChangeText={text => {
                  setEmail(text);
                }}
                placeholder="電郵地址"
                style={{ height: 48, textAlign: 'center', fontSize: 18, color: '#9e9e9e' }}
                placeholderTextColor={'#9e9e9e'}
              />
            </View>
            <TouchableOpacity
              onPress={() => SendEmail()}
              style={{
                width: 80,
                justifyContent: 'center',
                alignItems: 'center',
                height: 48,
                borderWidth: 1,
                borderRadius: 10,
                marginLeft: 20,
              }}>
              <Text style={{ color: '#9e9e9e', }}>發送</Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              backgroundColor: '#eaeaea',
              marginTop: 10,
              width: sliderWidth - 80,
              borderRadius: 10,
            }}>
            <TextInput
              value={rand}
              onChangeText={text => {
                setRand(text);
              }}
              placeholder="驗證碼"
              style={{ height: 48, textAlign: 'center', fontSize: 18, color: '#9e9e9e' }}
              placeholderTextColor={'#9e9e9e'}
            />
          </View>
          <View
            style={{
              backgroundColor: '#eaeaea',
              marginTop: 10,
              width: sliderWidth - 80,
              borderRadius: 10,
            }}>
            <TextInput
              value={password}
              onChangeText={text => {
                setPassword(text);
              }}
              placeholder="新密碼"
              style={{ height: 48, textAlign: 'center', fontSize: 18, color: '#9e9e9e' }}
              placeholderTextColor={'#9e9e9e'}
            />
          </View>
          {/* <TouchableOpacity
            onPress={() => Changeforgetpassword()}
            style={{
              width: sliderWidth - 80,
              height: 48,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#1F0B71',
              borderRadius: 10,
              marginTop: 120,
              marginBottom: 8,

            }}>
            <Text style={{ color: '#ffffff', fontSize: 22 }}>確定更改</Text>
          </TouchableOpacity> */}
          <TouchableOpacity
            onPress={() => Changeforgetpassword()}
            style={{
              width: sliderWidth - 80,
              height: 48,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#1F0B71',
              borderRadius: 10,
              marginTop:40,
            }}>
            <Text style={{color: '#ffffff', fontSize: 22}}>確定更改</Text>
          </TouchableOpacity>
        </View>
        <View style={{height:40}}></View>
        <View
          style={{
            flex: 1,
            // justifyContent: 'flex-end',
            alignItems: 'flex-start',
            marginBottom: 30,
          }}>
          <Text
            style={{
              fontSize: 16,
              marginTop: 20,
              color: 'red',
              justifyContent: 'flex-end',
              marginLeft: 56,
              marginBottom: 5,
            }}>
            如有疑問，請於辦公時間向客服查詢
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 50,
            }}>
            <Image
              style={{ width: 36, height: 36 }}
              source={require('../../img/WhatsApp.png')}
            />
            <Text style={{ fontSize: 16, color: '#9e9e9e' }}>+852 6123 7080</Text>
          </View>
          <View style={{height:60}}></View>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}
const styles = StyleSheet.create({
  phoneInput: {
    width: SLIDER_WIDTH,
    textAlign: 'center',
    height: 48,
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
export default ForgetpasswordScreen;
