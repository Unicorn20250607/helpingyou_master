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

import Icon from 'react-native-vector-icons/Ionicons';
import { useIsFocused } from '@react-navigation/native';
import { } from '../../redux/actions';
//import * as i18n from '../../i18n/i18n';
//redux
import { useSelector, useDispatch } from 'react-redux';
import { setSearchHistory, setSearchListTitle } from '../../redux/actions';
import axios from '../../component/AxiosNet'; //axios
import style from '../../utils/style';
import { Buffer } from 'buffer';
// import SessionStorage from 'react-native-session-storage';


const IS_IOS = Platform.OS === 'ios';
const SLIDER_WIDTH = Dimensions.get('window').width;
const SLIDER_WIDTH2 = Dimensions.get('window').width / 2.2;
const SLIDER_WIDTH3 = Dimensions.get('window').width / 3.3;
const SLIDER_WIDTH4 = Dimensions.get('window').width / 4.3;
const SLIDER_HEIGHT = Dimensions.get('window').height;

const ITEM_WIDTH = 180;
const ITEM_HEIGHT = 150;


const ComAndInqScreen = ({ route, navigation }) => {
  // i18n.setI18nConfig();
  const isFocused = useIsFocused();
  //search
  const [userName, setuserName] = useState('  ');
  const [userPhone, setuserPhone] = useState('  ');
  const [userEmail, setuserEmail] = useState('  ');
  const [userDesc, seruserDesc] = useState('  ');
  const [cate, setCate] = useState();
  const [goods, setGoods] = useState();
  const [isLoading, seIsLoading] = useState(true);
  const [onSearchFocus, setOnSearchFocus] = useState(false);

  const [filteredDataSource, setFilteredDataSource] = useState([]);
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
  const comfirmOrder = async url => {
    Alert.alert('', '多謝你嘅意見。我地會盡快回覆你嘅查詢。', [
      { text: 'OK' },
    ]);
  }
  
  useEffect(() => {
    seIsLoading(true);
    try {
      fetchMyAPI().then(() => seIsLoading(false));
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);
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
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor: '#1F0B71', height: SLIDER_HEIGHT }}>
        <ScrollView style={{ backgroundColor: '#1F0B71' }}>
          <View style={{ justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 24, color: '#ffffff' }}>意見及查詢</Text>
            <TextInput
              style={{
                height: 40,
                width: '94%',
                borderColor: 'gray',
                borderWidth: 1,
                marginTop: 20,
                backgroundColor: '#ffffff',
                // paddingLeft: '3%',
                color: '#1F0B71'
              }}
              onPress={()=>setuserName}
              placeholderTextColor={'#1F0B71'}
              placeholder={"  稱呼"}
            />
            <TextInput
              style={{
                height: 40,
                width: '94%',
                borderColor: 'gray',
                borderWidth: 1,
                marginTop: 20,
                backgroundColor: '#ffffff',
                color: '#1F0B71'
                // paddingLeft: '3%',
              }}
              onPress={()=>setuserPhone}
              placeholderTextColor={'#1F0B71'}
              placeholder={"  聯絡電話"}
            />
            <TextInput
              style={{
                height: 40,
                width: '94%',
                borderColor: 'gray',
                borderWidth: 1,
                marginTop: 20,
                backgroundColor: '#ffffff',
                color: '#1F0B71'
                // paddingLeft: '3%',
              }}
              onPress={()=>setuserEmail}
              placeholderTextColor={'#1F0B71'}
              placeholder={"  電子郵件地址"}
            />
            <TextInput
              style={{
                height: 150,
                width: '94%',
                borderColor: 'gray',
                borderWidth: 1,
                marginTop: 20,
                backgroundColor: '#ffffff',
                color: '#1F0B71'
                // paddingLeft: '3%',
              }}
              onPress={()=>seruserDesc}
              placeholderTextColor={'#1F0B71'}
              placeholder={"  意見及查詢內容"}
              
            />
          </View>
          <View style={{alignItems:'center',marginTop:10}}>
              <TouchableOpacity  style={{backgroundColor:'#d3662e',  width: '94%',height:40,justifyContent:'center',alignItems:'center'}} onPress={()=>comfirmOrder()}><Text style={{color:'#ffffff',fontSize:20}}>確定送出</Text></TouchableOpacity>
              </View>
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

ComAndInqScreen.navigationOptions = ({ route, navigation }) => ({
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

export default ComAndInqScreen;
