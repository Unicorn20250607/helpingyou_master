import React, { useEffect, useState, useCallback } from 'react';
import {
  FlatList,
  Dimensions,
  View,
  Text,
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
  TextInput,
  SafeAreaView,
  Platform,
  KeyboardAvoidingView,
  ActivityIndicator,
  ScrollView,
  Linking,
  StyleSheet,
  Image,
  Modal,
  TouchableHighlight,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
// import Carousel, { Pagination } from 'react-native-snap-carousel';
import SliderEntry from '../../component/SliderEntry';
import Icon from 'react-native-vector-icons/Ionicons';
import { useIsFocused } from '@react-navigation/native';
import { } from '../../redux/actions';
import * as i18n from '../../i18n/i18n';
//redux
import { useSelector, useDispatch } from 'react-redux';
import { setSearchHistory, setSearchListTitle } from '../../redux/actions';
import axios from '../../component/AxiosNet'; //axios
import style, { sliderWidth } from '../../utils/style';
import { Buffer } from 'buffer';
// import SessionStorage from 'react-native-session-storage';
import useJPush from '../Hooks/useJPush'; // 引入自定义 Hook

const IS_IOS = Platform.OS === 'ios';
const SLIDER_WIDTH = Dimensions.get('window').width;
const SLIDER_WIDTH2 = Dimensions.get('window').width / 2.2;
const SLIDER_WIDTH3 = Dimensions.get('window').width / 3.3;
const SLIDER_WIDTH4 = Dimensions.get('window').width / 4.3;
const SLIDER_HEIGHT = Dimensions.get('window').height;

const ITEM_WIDTH = 180;
const ITEM_HEIGHT = 150;


const FAQScreen = ({ route, navigation }) => {
  // useJPush();
  // i18n.setI18nConfig();
  const isFocused = useIsFocused();
  //search

  const [isLoading, seIsLoading] = useState(true);

  const [masterDataSource, setMasterDataSource] = useState([]);
  const searchFilterFunction = text => {
    if (text) {
      const newData = masterDataSource.filter(function (item) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredDataSource(newData);
    } else {
      setFilteredDataSource(masterDataSource);
    }
  };
  const OpenURL = async url => {
    // Checking if the link is supported for links with custom URL scheme.
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      // Opening the link with some app, if the URL scheme is "http" the web link should be opened
      // by some browser in the mobile
      await Linking.openURL(url);
    } else {
      Alert.alert(`wrong url : ${url}`);
    }
  };
  //get api


  return (
    <>
      {/* {isLoading ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{marginTop: '40%'}}
          />
        </View>
      ) : ( */}
      {/* 核心修复1：移除固定height，用flex:1自适应 */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor: '#002161' }}>
        {/* 核心修复2：ScrollView移除固定height，添加contentContainerStyle让内容自适应 */}
        <ScrollView
          style={{ flex: 1, backgroundColor: '#002161' }}
          contentContainerStyle={{ flexGrow: 1 }} // 关键：让内容撑满容器并支持滚动
          showsVerticalScrollIndicator={true} // 显示滚动条（可选，便于测试）
        >
          <Image
            source={require('../../img/privacy1.png')}
            style={{ width: sliderWidth, height: 800, resizeMode: 'contain' }} // 新增resizeMode避免变形
          ></Image>
          {/* 核心修复3：图片移除height:100%，改用自适应高度 */}
          <Image
            source={require('../../img/privacy2.png')}
            style={{ width: '100%', height: 800, resizeMode: 'contain',top:-30 }} // 用contain替代stretch，避免撑满屏幕
          ></Image>

          {/* 注释的FAQ内容（保留） */}
          {/* <View style={{ borderWidth: 1, borderColor: '#ffffff', padding: 15, width: '98%', marginTop: 40,backgroundColor:'#ffffff',alignSelf:'center' }}>
            <Text style={{ color: '#002161',fontWeight:'bold' }}>Q1，你們的服務時間？</Text>
            <Text style={{ color: '#010101', marginTop: 10,fontWeight:'bold' }}>我們的配對服務是24x7運作，透過幫緊你
              APP・全天候幫你配對師傅，助你解決大小
              問題。</Text>
          </View>
          <View style={{ borderWidth: 1, borderColor: '#ffffff', padding: 15, width: '98%', marginTop: 20,backgroundColor:'#ffffff',alignSelf:'center' }}>
            <Text style={{ color: '#002161',fontWeight:'bold' }}>02，落柯打後，可以免費取消？</Text>
            <Text style={{ color: '#010101', marginTop: 10,fontWeight:'bold'  }}>可以，用户使用幫緊你APP無須付任何費用，取消後就不會再顯示師傅的資料。</Text>
          </View>


          <View style={{ borderWidth: 1, borderColor: '#ffffff', padding: 15, width: '98%', marginTop: 20,backgroundColor:'#ffffff',alignSelf:'center'}}>
            <Text style={{ color: '#002161',fontWeight:'bold' }}>Q3，有師傅接柯打後，見到有師傅的聯絡資料，
              需主動打電話給他嗎？</Text>
            <Text style={{ color: '#010101', marginTop: 10,fontWeight:'bold'  }}>可按用户急切性，而選擇主動聯絡師傅或等師傅回覆，</Text>
          </View>
          <View style={{ borderWidth: 1, borderColor: '#ffffff', padding: 15, width: '98%', marginTop: 20,backgroundColor:'#ffffff',alignSelf:'center' }}>
            <Text style={{ color: '#002161',fontWeight:'bold', }}>Q4，落柯打後，有幾多位師傅聯繫我？如果不合適可以取消？</Text>
            <Text style={{ color: '#010101', marginTop: 10,color:'#010101',fontWeight:'bold'  }}>最少有2位師傅會聯絡你，如果不合適可以再重新落柯打直至找到合適。</Text>
          </View>
          <View style={{ borderWidth: 1, borderColor: '#ffffff', padding: 15, width: '98%', marginTop: 20,backgroundColor:'#ffffff',alignSelf:'center' }}>
            <Text style={{ color: '#002161',fontWeight:'bold' }}>Q5，如果師傅態度惡劣或者服務欠佳，可以向平台反映及投訴？</Text>
            <Text style={{ color: '#010101', marginTop: 10,color:'#010101',fontWeight:'bold'  }}>可以於完成柯打後對師傅服務進行評分，亦可聯絡我哋，我們會跟進了解，有</Text>
          </View>
          <View style={{ borderWidth: 1, borderColor: '#ffffff', padding: 15, width: '98%', marginTop: 20,backgroundColor:'#ffffff',alignSelf:'center' }}>
            <Text style={{ color: '#002161',fontWeight:'bold' }}>Q6，師傅有照牌或豐富相關工作經驗？</Text>
            <Text style={{ marginTop: 10,color:'#010101',fontWeight:'bold'  }}>成為幫緊你的師傅，都需上載照牌及證書 及通過基本考核，上門服務前，用户亦可以向師傅要求出示相關證明保障自己利益。</Text>
          </View> */}

        </ScrollView>
      </KeyboardAvoidingView>
      {/* )} */}
    </>
  );
};

const styles = StyleSheet.create({
  heaservice: {
    width: SLIDER_WIDTH3,
    height: SLIDER_WIDTH3,
    margin: 3,
    borderRadius: 10,
  },
  proservice: {
    width: SLIDER_WIDTH4,
    height: SLIDER_WIDTH4,
    margin: 3,
    borderRadius: 10,
  },
  baseText: {
    marginBottom: 10,
    color: '#ffffff',
  },
  titleText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  Imagestyle: {
    resizeMode: 'contain',
    width: '100%',
    height: 280,
  },
  modalView: {
    margin: 20,
    marginTop: 80,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  openButton: {
    backgroundColor: '#F194FF',
    borderRadius: 10,
    width: 80,
    padding: 10,
    elevation: 2,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
  },
  modalText: {
    marginBottom: 15,
  },
  login: {
    elevation: 1,
  },
});

FAQScreen.navigationOptions = ({ route, navigation }) => ({
  title: route.params ? route.params.title : '',
  headerTintColor: '#ffffff',
  headerStyle: {
    backgroundColor: '#ff9601',
  },
  headerTitleStyle: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  headerShown: true,
  headerLeft: () => (
    <Icon
      style={{ fontSize: 35 }}
      name="chevron-back"
      onPress={() => navigation.pop()}
    />
  ),
});

export default FAQScreen;