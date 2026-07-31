import React, { useEffect, useState } from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  BackHandler,
  Dimensions,
  Keyboard,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  TouchableWithoutFeedback,
  Modal,
  Alert,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import axios from '../../component/AxiosNet'; //axios
import { Icon } from 'react-native-elements';
import { fonts } from 'react-native-elements/dist/config';
import { color } from 'react-native-elements/dist/helpers';
import { TabView, SceneMap } from 'react-native-tab-view';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Linking } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { sliderWidth } from '../../utils/style';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SearchRemarkScreen = ({ route, navigation }) => {
  const IS_IOS = Platform.OS === 'ios';
  const SLIDER_WIDTH = Dimensions.get('window').width;
  const SLIDER_HEIGHT = Dimensions.get('window').height;
  const isFocused = useIsFocused();
  const [modal, setmodal] = useState(false);
  const [order, setOrder] = useState();
  const [status, setStatus] = useState(route.params.status);
  const [isLoading, seIsLoading] = useState(true);
  const [price, setPrice] = useState(true);
  const [remark, setRemark] = useState(true);

  async function fetchMyAPI() {
    const order = await axios.get('Apps/getMosterOrder', {
      params: {
        out_trade_no: route.params.out_trade_no,
      },
    });
    if (order) {
      setRemark(order.data.data[0].remark)
      setPrice(order.data.data[0].allMoney)
    }
  }
  async function comfirm() {
    Alert.alert('儲存成功');
    navigation.pop()
    const SaveChatRecord = await axios.post('Apps/SaveRemark', {
      out_trade_no: route.params.out_trade_no,
      remark: remark,
      allMoney: price,
    })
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
      {isLoading ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{ marginTop: '40%' }}
          />
        </View>
      ) : (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
          <View style={{ flex: 1, height: SLIDER_HEIGHT, backgroundColor: '#ffffff' }}>
            <View style={{ width: sliderWidth, alignItems: 'center', height: SLIDER_HEIGHT / 1.5, justifyContent: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold',color:'#010101' }}>成交金額</Text>
              <Text style={{ fontSize: 20, color: 'red' }}>只供師傅查詢（機密資料）</Text>
              <View style={{ width: sliderWidth - 120, marginTop: 10, height: 50, borderRadius: 10, backgroundColor: '#f3f3f3', alignItems: 'center', justifyContent: 'center' }}>
                <TextInput
                  value={price}
                  onChangeText={text => {
                    setPrice(text);
                  }}
                  keyboardType="numeric"
                  style={{ fontSize: 20, fontWeight: 'bold', width: '100%', textAlign: 'center', color: '#999999', }} placeholder='輸入金額' placeholderTextColor={'#999999'} ></TextInput>
              </View>

              <Text style={{ fontSize: 20, marginTop: 40, marginBottom: 10,color:'#010101' }}>備忘錄</Text>
              <Text style={{ width: sliderWidth - 120,color:'#010101' }}>師傅可輸入關於此訂單的任何資料，如客戶要求、材料用品、開工時間，以便有系統地紀錄每一個需求。</Text>
              <TextInput
                multiline={true}
                value={remark}
                onChangeText={text => setRemark(text)}
                style={{
                  width: sliderWidth - 120,
                  marginTop: 10,
                  minHeight: 240,
                  borderRadius: 10,
                  backgroundColor: '#f3f3f3',
                  fontSize: 20,
                  fontWeight: 'bold',
                  textAlign: 'center', // 水平居中（控制文本和占位符的水平位置）
                  textAlignVertical: 'center', // 垂直居中（控制文本和占位符的垂直位置）
                  padding: 15, 
                  color:'#999999'
                  // 移除alignItems和justifyContent，它们属于容器样式，不适用于TextInput自身
                }}
                placeholder="內容"
                placeholderTextColor="#999999"
                autoCapitalize="none"
                
              ></TextInput>
            </View>
            <View style={{
              flex: 1,
              justifyContent: 'flex-end',
              alignItems: 'center',
              marginBottom: 20
            }}>
              <TouchableOpacity onPress={() => comfirm()} style={{ width: 140, height: 48, backgroundColor: '#1F0B71', justifyContent: 'center', alignItems: 'center', borderRadius: 10, marginBottom: 10 }}>
                <Text style={{ color: '#ffffff', fontSize: 20 }}>儲存</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      )}
    </>
  );
};

SearchRemarkScreen.navigationOptions = ({ route, navigation }) => ({
  title: '備忘錄',
  headerStyle: {
    backgroundColor: '#1F0B71',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: 'bold',
  },
  headerTitleAlign: 'center',
  headerShown: true,
  headerLeft: () => (
    <Ionicons
      style={{ fontSize: 35, color: '#ffffff' }}
      name="chevron-back"
      onPress={() => navigation.pop()}
    />
  ),
});

export default SearchRemarkScreen;
