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

//import * as i18n from '../../i18n/i18n';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import EIcon from 'react-native-vector-icons/EvilIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import { uri } from '@env';
import { Input } from 'react-native-elements';

import { sliderWidth } from '../../utils/style';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserChangePasswordScreen = ({ navigation }) => {
  const SLIDER_HEIGHT = Dimensions.get('window').height;
  const windowWidth = Dimensions.get('window').width
  const isFocused = useIsFocused();
  const [password, setPassword] = useState();
  const [newpassword, setNewpassword] = useState();
  const [secondpassword, setSecondpassword] = useState();

  const confirm = async () => {

    if ((!password) || (!newpassword) || (!secondpassword)) {
      Alert.alert('提示', '請完善資料', [
        { text: 'OK' },
      ]);
    } else if ((newpassword.length < 5) || (secondpassword.length < 5)) {
      Alert.alert('提示', '密碼輸入長度不正確', [
        { text: 'OK' },
      ]);
    } else if (newpassword != secondpassword) {
      Alert.alert('提示', '兩次密碼輸入不一致', [
        { text: 'OK' },
      ]);
    } else {
      var receive_user_id = await AsyncStorage.getItem('loginuid');
      const ChangePassword = await axios.post('Apps/ChangePassword', {
        uid: receive_user_id,
        password: password,
        newpassword: newpassword,
      })
      Alert.alert('提示', ChangePassword.data.message, [
        { text: 'OK' },
      ]);
      if (ChangePassword.data.code == '0') {
        setTimeout(() => {
          navigation.navigate('UserCenterScreen');
        }, 800);
      }
    }
  };
  useEffect(() => {
    try {
      fetchMyAPI();
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);


  return (
    <View style={{ flex: 1, flexDirection: 'column', alignItems: 'center',  width: windowWidth, backgroundColor: '#ffffff', height: SLIDER_HEIGHT }}>
      <View style={{ width: windowWidth, alignItems: 'center', justifyContent: 'center', height: SLIDER_HEIGHT - 500 }}> 
        <Text style={{ fontSize: 20, margin: 10,color:'#010101',marginTop:60 }}>請輸入舊密碼</Text>
        <TextInput
          value={password}
          onChangeText={text => {
            setPassword(text);
          }}
          style={{ padding: 15, width: sliderWidth - 40, backgroundColor: '#f3f3f3', height: 60, borderRadius: 10,color:'#010101'  }} placeholder='密碼不能少於6位字符' placeholderTextColor='#010101'></TextInput>
        <View style={{ height: 2, width: sliderWidth, backgroundColor: '#b4b4b4', margin: 30 }}></View>
        <Text style={{ fontSize: 20, margin: 10,color:'#010101' }}>請輸入新密碼</Text>
        <TextInput
          value={newpassword}
          onChangeText={text => {
            setNewpassword(text);
          }}
          style={{ padding: 15, width: sliderWidth - 40, backgroundColor: '#f3f3f3', height: 60, borderRadius: 10,color:'#010101' }} placeholder='密碼不能少於6位字符'
          placeholderTextColor='#010101'
          ></TextInput>
        <Text style={{ fontSize: 20, margin: 10, color: 'red' }}>請重新輸入密碼</Text>
        <TextInput
          value={secondpassword}
          onChangeText={text => {
            setSecondpassword(text);
          }}
          style={{ padding: 15, width: sliderWidth - 40, backgroundColor: '#f3f3f3', height: 60, borderRadius: 10,color:'#010101' }} placeholder='密碼不能少於6位字符'
          placeholderTextColor='#010101'
          ></TextInput>
      </View>

      <View style={{
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: 20
      }}>
        {/* <TouchableOpacity onPress={() => navigation.navigate('UserCenterScreen')} style={{ width: '50%', height: 60, backgroundColor: '#1F0B71', borderRadius: 10, alignItems: 'center', marginTop: SLIDER_HEIGHT, justifyContent: 'center', position: 'absolute', flexDirection: 'column-reverse', }}>
        <Text style={{ color: '#ffffff', fontSize: 18, fontWeight: 'bold', }}>儲存密碼  </Text>
      </TouchableOpacity> */}

        <TouchableOpacity onPress={() => confirm()} style={{ width: 200, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1F0B71' }}>
          <Text style={{ fontSize: 18, color: '#ffffff', fontWeight: 'bold' }}>儲存密碼</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default UserChangePasswordScreen;
