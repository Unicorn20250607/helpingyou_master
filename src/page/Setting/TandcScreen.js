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

const UserProfileScreen = ({ navigation }) => {
  const SLIDER_HEIGHT = Dimensions.get('window').height - 300;
  console.log(SLIDER_HEIGHT)
  return (
    <View style={{ flexDirection: 'column', alignItems: 'center', marginTop: 15 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: '100%', marginBottom: 20 }}>
        <View style={{ width: '100%', borderRadius: 10, alignItems: 'center', justifyContent: 'center', alignItems: 'center', flexDirection: 'row' }}>
          <OIcon name="clock" style={{ fontSize: 24 }}></OIcon>
          <Text style={{ fontSize: 20, color: '#1F0B71', fontWeight: 'bold' }}>只顯示3個月內的柯打</Text>
          {/* <Image
            source={require('../../img/master.png')}
            style={{ width: 120, height: 120 }}></Image>
            <Text style={{position:'absolute',fontSize:22,color:'#1F0B71'}}>更新頭像</Text> */}
        </View>
      </View>
      <ScrollView
        style={{ height: SLIDER_HEIGHT, width: '100%' }}>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
        <View style={{ width: '90%', height: 160, backgroundColor: '#1F0B71', borderRadius: 20, justifyContent: 'center', marginBottom: 10 }}>
            <View style={{ alignItems: 'flex-end', width: '100%' }}>
              <MaterialIcons style={{ fontSize: 24, color: '#ffffff', position: 'relative', marginRight: 10 }} name="clear"></MaterialIcons>
            </View>
            <View><Text style={{ color: '#ffffff', fontSize: 20, marginLeft: 15, marginTop: 5, marginBottom: 5 }}>柯打:0868 林生/屯門區/96883212</Text></View>
            <View><Text style={{ color: '#ffffff', fontSize: 20, marginLeft: 15, marginTop: 5, marginBottom: 5 }}>內容: 廁所沖唔到水，底部漏水</Text></View>
            <View style={{ flexDirection: 'row', marginLeft: 15, marginTop: 5, marginBottom: 5, justifyContent: 'center' }}>
              <View style={{ borderWidth: 2, borderColor: '#ffffff', borderRadius: 8 }}><Text style={{ color: '#ffffff', margin: 6, fontWeight: 'bold', fontSize: 18 }}>已完成柯打 03/03/2025</Text></View>
            </View>
          </View>

          <View style={{ width: '90%', height: 160, backgroundColor: '#1F0B71', borderRadius: 20, justifyContent: 'center', marginBottom: 10 }}>
            <View style={{ alignItems: 'flex-end', width: '100%' }}>
              <MaterialIcons style={{ fontSize: 24, color: '#ffffff', position: 'relative', marginRight: 10 }} name="clear"></MaterialIcons>
            </View>
            <View><Text style={{ color: '#ffffff', fontSize: 20, marginLeft: 15, marginTop: 5, marginBottom: 5 }}>柯打:0868 林生/屯門區/96883212</Text></View>
            <View><Text style={{ color: '#ffffff', fontSize: 20, marginLeft: 15, marginTop: 5, marginBottom: 5 }}>內容: 廁所沖唔到水，底部漏水</Text></View>
            <View style={{ flexDirection: 'row', marginLeft: 15, marginTop: 5, marginBottom: 5, justifyContent: 'center' }}>
              <View style={{ borderWidth: 2, borderColor: '#ffffff', borderRadius: 8 }}><Text style={{ color: '#ffffff', margin: 6, fontWeight: 'bold', fontSize: 18 }}>已完成柯打 03/03/2025</Text></View>
            </View>
          </View>

        

          
        </View>
      </ScrollView>
      <TouchableOpacity onPress={() => navigation.navigate('UserCenterScreen')}  style={{ width: '90%', height: 40, backgroundColor: '#fac613', marginTop: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center', position: 'relative', flexDirection: 'column-reverse', }}>
        <Text style={{ color: '#1F0B71', fontSize: 16, fontWeight: 'bold', }}>返回主頁  </Text>
      </TouchableOpacity>
    </View>
  );
};
export default UserProfileScreen;
