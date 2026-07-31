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
  KeyboardAvoidingView,
  Linking,
  Dimensions,
  ScrollView,
} from 'react-native';
import axios from '../../component/AxiosNet';

import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';

import * as i18n from '../../i18n/i18n';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import EIcon from 'react-native-vector-icons/EvilIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import { uri } from '@env';
import { sliderWidth } from '../../utils/style';

const UserProfileScreen = ({ navigation }) => {
  const windowheight = Dimensions.get('window').height;
  const SLIDER_HEIGHT = Dimensions.get('window').height - 250;
  const windowWidth = Dimensions.get('window').width

  return (
    <KeyboardAvoidingView>
      <View style={{ flexDirection: 'column', alignItems: 'center', width: windowWidth, backgroundColor: '#ffffff' }}>
        <ScrollView style={{ height: '100%' }}>
          <View style={{ width: windowWidth, alignItems: 'center' }}>
            <Image
              resizeMode='contain'
              style={{ height: 400, width: windowWidth }}
              source={require('../../img/system.png')}></Image>
            <TouchableOpacity
              onPress={() => Linking.openURL('whatsapp://send?phone=+85261237080')}
            >
              <Image
                resizeMode='contain'
                style={{ height: 100, width: windowWidth, top: -40 }}
                source={require('../../img/system-whatsapp.png')}></Image>
            </TouchableOpacity>

            {/* <View style={{top:-40}}>
              <View style={{ height: 40, width: sliderWidth - 20, borderRadius: 10, backgroundColor: '#ffbf00', alignItems: 'center', justifyContent: 'center', marginBottom: 10, }}><Text style={{ color: '#010101' }}>注意事項</Text></View>
              <View style={{ width: sliderWidth - 30 }}>
                <Text style={{ marginBottom: 10, color: '#010101' }}>1. 黃金會員及鉑金會員的基本月費不包括帶有星星的服務範疇，可按需要於基本費用上額外繳付$800 以開通所有服務範疇。黑鑽會員只需繳付月費三個月套餐即可開通所有服務範疇（無需額外繳付）</Text>
                <Text style={{ marginBottom: 10, color: '#010101' }}>2. 加入付費會員計劃前，請先了解清楚我們的運作模式及條款，如有疑問，歡迎向客服查詢。</Text>
                <Text style={{ marginBottom: 10, color: '#010101' }}>3. 如接收大量客戶投訴或劣評、技術不足、態度惡劣或個人/職業操守等問題，有機會遭到本平台終止一切合作，所繳交的費用將不作退還。</Text>

              </View>
              <View style={{ height: 40, width: sliderWidth - 20, borderRadius: 10, backgroundColor: '#ffbf00', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}><Text style={{ color: '#010101' }}>銀行帳號資料</Text></View>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', width: sliderWidth - 40 }}>
                <Image style={{ width: 48, height: 48 }} source={require('../../Imgmember/shanghaibank.png')}></Image>
                <View style={{ flexDirection: 'column', marginLeft: 15 }}>
                  <Text style={{ margin: 3, color: '#010101' }}>上海商業銀行</Text>
                  <Text style={{ margin: 3, color: '#010101' }} >Shanghai Commercial Bank:</Text>
                  <Text style={{ margin: 3, color: '#010101' }} >A/C：025 346-82-06653-0</Text>
                </View>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', width: sliderWidth - 40 }}>
                <Image style={{ width: 48, height: 48 }} source={require('../../Imgmember/chinabank.png')}></Image>
                <View style={{ flexDirection: 'column', marginLeft: 15 }}>
                  <Text style={{ margin: 3, color: '#010101' }}>中國銀行 (香港)</Text>
                  <Text style={{ margin: 3, color: '#010101' }} >Bank of China (Hong Kong) Limited
                  </Text>
                  <Text style={{ margin: 3, color: '#010101' }} >A/C：012-687-20404046</Text>
                </View>
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', width: sliderWidth - 40 }}>
                <Image style={{ width: 48, height: 48 }} source={require('../../Imgmember/fps.png')}></Image>
                <View style={{ flexDirection: 'column', marginLeft: 15 }}>
                  <Text style={{ margin: 3, color: '#010101' }}>轉數快 FPS</Text>
                  <Text style={{ margin: 3, color: '#010101' }} >ID: 106589534 </Text>

                </View>

              </View>
              <View style={{ flexDirection: 'column', marginTop: 10, justifyContent: 'flex-start', width: sliderWidth - 40 }}>
                <Text style={{ marginBottom: 10, color: '#010101' }}>公司名稱：Unicorn Intelligence Company Limited</Text>
                <Text style={{ color: '#010101' }} >請將入數紙或轉帳截圖 WhatsApp至 6123 7080客服團隊將與你進行確認。付費會員計劃會於到帳當日開始計</Text>
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('UserCenterScreen')} style={{ width: '90%', height: 40, backgroundColor: '#fac613', borderRadius: 10, alignItems: 'center', justifyContent: 'center', flexDirection: 'column-reverse', marginTop: 20, marginBottom: 20 }}>
                <Text style={{ color: '#1F0B71', fontSize: 16, fontWeight: 'bold', }}>返回主頁  </Text>
              </TouchableOpacity>
            </View> */}
          </View>
        </ScrollView>

      </View>
    </KeyboardAvoidingView>

  );
};
export default UserProfileScreen;
