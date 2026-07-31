import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  BackHandler,
  Dimensions,
  ActivityIndicator,
  ScrollView,
  Modal,
  Alert,
  TouchableOpacity,
  TextInput,
  Platform,
  Keyboard, // 引入键盘模块
  Animated, // 引入动画模块
 
} from 'react-native';
import axios from '../../component/AxiosNet';
import { Icon } from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { TabView, SceneMap } from 'react-native-tab-view';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { Linking } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { sliderWidth } from '../../utils/style';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SearchReportScreen = ({ route, navigation }) => {
  const IS_IOS = Platform.OS === 'ios';
  const SLIDER_WIDTH = Dimensions.get('window').width;
  const SLIDER_HEIGHT = Dimensions.get('window').height;
  const isFocused = useIsFocused();
  const [ReportData, setReportData] = useState([]);
  const [remark, setRemark] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  // 用于键盘弹出时的动画值
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [animation] = useState(new Animated.Value(0));

  // 监听键盘显示/隐藏事件
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      (e) => {
        // 获取键盘高度并设置动画
        const height = e.endCoordinates.height;
        setKeyboardHeight(height);
        Animated.timing(animation, {
          toValue: height,
          duration: 200,
          useNativeDriver: false,
        }).start();
      }
    );

    const keyboardDidHideListener = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        // 键盘隐藏时重置动画
        Animated.timing(animation, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }).start();
        setKeyboardHeight(0);
      }
    );
    // 清理监听器
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [animation]);
  async function comfirm() {
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    if (ReportData.length > 0) {
      const SaveReport = await axios.post('Apps/SaveReport', {
        out_trade_no: route.params.out_trade_no,
        uid: receive_user_id,
        remark: remark,
        reason: JSON.stringify(ReportData),
      })
      console.log(route.params.out_trade_no)
      if (SaveReport) {
        setTimeout(() => {
          Alert.alert('舉報成功 ✅', [
            { text: 'OK', onPress: () => navigation.pop() },
          ]);
        }, 1200);
      }
    } else {
      Alert.alert('溫馨提示 🔔', '請選擇最少一項舉報項目', [
        { text: 'OK' },
      ]);
    }
  }

  // 计算输入框容器的底部间距（键盘高度）
  const inputContainerStyle = {
    marginBottom: animation.interpolate({
      inputRange: [0, keyboardHeight],
      outputRange: [20, keyboardHeight + 20],
    }),
  };

  return (
    <>
      {isLoading ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator
            color="#009b88"
            size="large"
          />
        </View>
      ) : (
        <ScrollView
          style={{ flex: 1, backgroundColor: '#ffffff' }}
          keyboardShouldPersistTaps="handled" // 点击其他区域关闭键盘
        >
          <View style={{ width: SLIDER_WIDTH, height: 48, backgroundColor: '#1F0B71', justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 20 }}>
            <Text style={{ color: '#ffffff', fontSize: 20, fontWeight: 'bold' }}>舉報情況</Text>
          </View>

          <Text style={{ textAlign: 'center', margin: 10, fontSize: 20,color:'#010101' }}>
            師傅可舉報客戶的不合當行為或其他異常情況
          </Text>

          {/* 举报选项 */}
          <TouchableOpacity
            onPress={() => {
              if (ReportData.includes('電話未能接通')) {
                setReportData(ReportData.filter(e => e != '電話未能接通'));
              } else {
                setReportData([...ReportData, '電話未能接通']);
              }
            }}
            style={{
              width: SLIDER_WIDTH - 24,
              height: 40,
              margin: 10,
              backgroundColor: ReportData.includes('電話未能接通') ? '#2196f3' : '#f3f3f3',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: 'bold',color:'#010101' }}>電話未能接通</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (ReportData.includes('服務中途失聯')) {
                setReportData(ReportData.filter(e => e != '服務中途失聯'));
              } else {
                setReportData([...ReportData, '服務中途失聯']);
              }
            }}
            style={{
              width: SLIDER_WIDTH - 24,
              height: 40,
              margin: 10,
              backgroundColor: ReportData.includes('服務中途失聯') ? '#2196f3' : '#f3f3f3',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: 'bold',color:'#010101' }}>服務中途失聯</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (ReportData.includes('拖欠服務款項')) {
                setReportData(ReportData.filter(e => e != '拖欠服務款項'));
              } else {
                setReportData([...ReportData, '拖欠服務款項']);
              }
            }}
            style={{
              width: SLIDER_WIDTH - 24,
              height: 40,
              margin: 10,
              backgroundColor: ReportData.includes('拖欠服務款項') ? '#2196f3' : '#f3f3f3',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: 'bold',color:'#010101' }}>拖欠服務款項</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              if (ReportData.includes('超出服務要求')) {
                setReportData(ReportData.filter(e => e != '超出服務要求'));
              } else {
                setReportData([...ReportData, '超出服務要求']);
              }
            }}
            style={{
              width: SLIDER_WIDTH - 24,
              height: 40,
              margin: 10,
              backgroundColor: ReportData.includes('超出服務要求') ? '#2196f3' : '#f3f3f3',
              justifyContent: 'center',
              alignItems: 'center'
            }}
          >
            <Text style={{ fontSize: 20, fontWeight: 'bold',color:'#010101' }}>超出服務要求</Text>
          </TouchableOpacity>

          {/* 留言输入框 */}
          <TextInput
            value={remark}
            onChangeText={text => setRemark(text)}
            style={{
              width: SLIDER_WIDTH - 24,
              height: 200,
              backgroundColor: '#f3f3f3',
              fontSize: 20,
              margin: 10,
              padding: 10, 
              textAlignVertical: 'top', 
              color:'#010101'
            }}
            multiline
            placeholder='留言： （其他情況反映）'
            placeholderTextColor='#010101'
          />

          {/* 提交按钮 - 使用动画控制底部间距 */}
          <Animated.View style={[
            {
              justifyContent: 'center',
              alignItems: 'center',
            },
            inputContainerStyle
          ]}>
            <TouchableOpacity
              onPress={() => comfirm()}
              style={{
                width: 200,
                height: 40,
                backgroundColor: '#1F0B71',
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: 10,
                marginTop: 40,
                elevation: 2, // 增加阴影，提升视觉效果
              }}
            >
              <Text style={{ color: '#ffffff', fontSize: 20, fontWeight: 'bold' }}>確定提交</Text>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>
      )}
    </>
  );
};

SearchReportScreen.navigationOptions = ({ route, navigation }) => ({
  title: '舉報客戶',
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

export default SearchReportScreen;
