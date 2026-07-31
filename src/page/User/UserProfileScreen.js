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
} from 'react-native';
import axios from '../../component/AxiosNet';

import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';

//import * as i18n from '../../i18n/i18n';
import Icon from 'react-native-vector-icons/MaterialIcons';
import EIcon from 'react-native-vector-icons/EvilIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import { uri } from '@env';

const UserProfileScreen = ({ navigation }) => {

  const confirm = () => {

    Alert.alert('提示', '如需更改服務類別，請發送新類別的證明文件給予客戶作審核。');
  }
  return (
    <View style={{ flexDirection: 'column', alignItems: 'center', marginTop: 15 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: '100%' }}>
        <View style={{ width: '50%', borderWidth: 2, borderColor: '#fac613', borderRadius: 10, alignItems: 'center', justifyContent: 'center', alignItems: 'center' }}>
          <Image
            source={require('../../img/master.png')}
            style={{ width: 120, height: 120 }}></Image>
          <Text style={{ position: 'absolute', fontSize: 22, color: '#1F0B71' }}>更新頭像</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, height: 36, backgroundColor: '#1F0B71', borderRadius: 5, alignItems: 'center' }}>
        <View style={{ marginLeft: 10, alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>更改師傅名稱:</Text>
        </View>
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', width: '70%' }}>Eddie PENG</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, height: 36, backgroundColor: '#1F0B71', borderRadius: 5, alignItems: 'center' }}>
        <View style={{ marginLeft: 10, alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>更改登入密碼:</Text>
        </View>
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', width: '70%' }}>9577321</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, height: 36, backgroundColor: '#1F0B71', borderRadius: 5, alignItems: 'center' }}>
        <View style={{ marginLeft: 10, alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>更改聯絡電話:</Text>
        </View>
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', width: '70%' }}>9577321</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, height: 36, backgroundColor: '#1F0B71', borderRadius: 5, alignItems: 'center' }}>
        <View style={{ marginLeft: 10, alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>更改服務類別:</Text>
        </View>
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', width: '70%' }}>9577321</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, height: 36, backgroundColor: '#1F0B71', borderRadius: 5, alignItems: 'center' }}>
        <View style={{ marginLeft: 10, alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>更改服務地區:</Text>
        </View>
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', width: '70%' }}>9577321</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', width: '90%', marginTop: 15, height: 36, backgroundColor: '#1F0B71', borderRadius: 5, alignItems: 'center' }}>
        <View style={{ marginLeft: 10, alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold' }}>更改服務地址:</Text>
        </View>
        <View style={{ width: '100%', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 16, fontWeight: 'bold', width: '70%' }}>9577321</Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => confirm()} style={{ width: '90%', height: 40, backgroundColor: '#fac613', marginTop: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: '#1F0B71', fontSize: 16, fontWeight: 'bold', }}>儲存資料</Text>
      </TouchableOpacity>
    </View>
  );
};
export default UserProfileScreen;
