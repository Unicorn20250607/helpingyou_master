import React, { useState, useEffect } from 'react';
import {
  AppState,
  KeyboardAvoidingView,
  Platform,
  Text,
  Keyboard,
  View,
  TextInput,
  SafeAreaView,
  useWindowDimensions,
  TouchableWithoutFeedback,
  Button,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  ScrollView,
  Dimensions,
  Image,
  Alert,
  ActivityIndicator,

} from 'react-native';
import {
  Table,
  TableWrapper,
  Row,
  Rows,
  Col,
  Cols,
  Cell,
} from 'react-native-table-component';

import { uri } from '@env';
import axios from '../../component/AxiosNet';
//import * as i18n from '../../i18n/i18n';
// import moment from 'moment';
import Icon from 'react-native-vector-icons/Ionicons';
import { setSearchHistory, setSearchListTitle } from '../../redux/actions';
import { useIsFocused } from '@react-navigation/native';
import FeatherIcons from 'react-native-vector-icons/Feather';
import { useSelector, useDispatch } from 'react-redux';
import { TabView, SceneMap } from 'react-native-tab-view';
import { sliderWidth } from '../../utils/style';
import AsyncStorage from '@react-native-async-storage/async-storage';
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
// import JPush from 'jpush-react-native';
const ChatListScreen = ({ route, navigation }) => {
  const [currentAppState, setCurrentAppState] = useState(AppState.currentState);
  // JPush.init({"appKey":"10338d1e88c41a007b567769","channel":"dev","production":0});
  
  // this.notificationListener = result => {
  //   console.log("notificationListener:" + JSON.stringify(result))
  //   alert(JSON.stringify(result))
  // };
  // JPush.addNotificationListener(this.notificationListener);

  // useEffect(() => {
  //   // 1. 注册应用状态变化监听
  //   const appStateSubscription = AppState.addEventListener(
  //     'change', 
  //     handleAppStateChange
  //   );
  //   // 2. 初始启动时触发（冷启动：点击图标从“未运行”启动）
  //   // handleInitialLaunch();
  //   // 3. 组件卸载时移除监听，避免内存泄漏
  //   return () => {
  //     appStateSubscription.remove();
  //   };
  // }, []);
  // 处理应用状态变化（核心逻辑）
  // const handleAppStateChange = (nextAppState) => {
    // 关键判断：应用从“后台”切回“前台”（用户点击应用图标/多任务栏唤起）
    // if (currentAppState === 'background' && nextAppState === 'active') {
    //   console.log('用户点击应用（从后台切回前台）');
    //   // 执行业务逻辑：如刷新数据、重新初始化服务、弹出通知等
    //   onAppClicked();
    // }
    // JPush.setBadge({"badge":0,"appBadge":0}) 
    // 更新当前状态
  //   setCurrentAppState(nextAppState);
  // };
  // 处理应用“冷启动”（首次点击图标启动，从“未运行”到“前台”）
  // const handleInitialLaunch = () => {
  //   if (currentAppState === 'active') {
  //     console.log('用户点击应用（冷启动，首次打开）');
  //     onAppColdLaunch();
  //   }
  // };
  // 点击应用后的业务逻辑（示例）
  // const onAppClicked = () => {
  //   Alert.alert('应用被点击', '从后台切回前台，已刷新最新数据');
  //   // 实际场景：刷新消息列表、检查登录状态、更新未读角标等
  //   // refreshMessageList();
  //   // checkLoginStatus();
  // };
  // 冷启动后的业务逻辑（示例）
  // const onAppColdLaunch = () => {
  //   console.log('应用冷启动初始化：如初始化推送、加载配置等');
  //   // 实际场景：初始化JPush、加载本地缓存、请求全局配置等
  //   // initJPush();
  //   // loadLocalCache();
  // };
  const layout = useWindowDimensions();
  const [index, setIndex] = React.useState(0);
  const [order, setOrder] = useState();
  const [master_user_id, setmaster_user_id] = useState('');
  async function fetchMyAPI() {
    var master_user_id = await AsyncStorage.getItem('loginuid');
    // var master_user_id = 95
    const order = await axios.get('Apps/OrderData', {
      params: {
        master_user_id: master_user_id,
      },
    });
    if (order) {
      setOrder(order.data.data);
    }
    console.log('order' + order)
  }
  // const { userId, userToken } = useSelector(state => state.loginReducer);
  const [isLoading, seIsLoading] = useState(true);
  const isFocused = useIsFocused();
  useEffect(() => { 
    seIsLoading(true);
    try {
      fetchMyAPI().then(() => seIsLoading(false));
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);
  const styles = StyleSheet.create({
    tabletainstyle: {
      flexDirection: 'row',
      width: windowWidth,
      // flexWrap: 'nowrap',
    },
    flatListstyle: {
      flexDirection: 'row',
      width: windowWidth,
      // flexWrap: 'nowrap',
      borderBottomWidth: 1,
      height: '100%',
    },
    trstyle: {
      flexDirection: 'row',
      width: windowWidth,
      // flexWrap: 'nowrap',
      borderBottomWidth: 1,
    },
    tr2style: {
      flexDirection: 'row',
      width: windowWidth,
      // flexWrap: 'nowrap',
      borderBottomWidth: 1,
    },

    tdstyle: {
      backgroundColor: '#D0F7D3',
      width: windowWidth / 4,
      height: 60,
      border: 1,
      borderColor: '#010101',
      justifyContent: 'center',
      alignItems: 'center',
    },
    td2style: {
      backgroundColor: '#D0F7D3',
      width: windowWidth / 4,
      height: 100,
      border: 1,
      borderColor: '#010101',
      justifyContent: 'center',
      alignItems: 'center',
    },
    textstyle: {
      color: '#010101',
      fontSize: 15,
      margin: 5,
    },
  });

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
        <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff', width: '100%'}}>
          <ScrollView>
    
            {order ? (
              <>
                {order.map((item, index) => (
                  <View style={{ alignItems: 'center', }}>
                    <TouchableOpacity onPress={() =>
                      navigation.navigate('Chat', {
                        screen: 'ChatScreen',
                        params: {
                          customer_user_id: item.customer_user_id,
                          master_user_id: item.master_user_id,
                          room_id: item.room_id,
                          master_name: item.master_name,
                          item_name: item.name,
                          out_trade_no: item.out_trade_no,
                        },
                      })
                    }>
                      <View style={{ flexDirection: 'row', width: sliderWidth - 10, alignItems: 'center' }}>
                        <View>
                          <Image
                            source={{ uri: item.coverImg }}
                            style={{ width: 60, height: 60, margin: 8 }}
                            resizeMode="contain"></Image>
                        </View>
                        <View style={{ flexDirection: 'column', margin: 8 }}>
                          <View
                            style={{
                              flexDirection: 'column',
                            }}>
                            <View
                              style={{
                                flexDirection: 'row',
                              }}>
                              <Text
                                numberOfLines={4}
                                style={{
                                  margin: 4,
                                  fontSize: 18,
                                  width: '65%',
                                  fontWeight: 'normal',
                                  color:'#010101'
                                }}>
                                {item.name}
                              </Text>
                              <Text style={{ color: '#9e9e9e', fontSize: 14,color:'#010101' }}>{item.addDate}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                              <View style={{ width: '80%' }}>
                                <Text style={{ margin: 3,color:'#010101' }}># {item.out_trade_no}</Text>
                                <Text style={{ margin: 3,color:'#010101' }}>{item.goodsname}</Text>
                                <Text style={{ margin: 3,color:'#010101' }}>{item.location}</Text>
                              </View>
                              {(item.count != 0) ? (
                              <View style={{ width: 24, height: 24, backgroundColor: 'red', borderRadius: 60, alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}><Text style={{ color: '#ffffff'}}>{item.count}</Text></View>
                              ):(<></>)}
                            </View>
                          </View>
                        </View>
                      </View>
                    </TouchableOpacity>
                    <View style={{ width: sliderWidth, height: 1, backgroundColor: '#9e9e9e' }}></View>
                  </View>
                ))}
              </>
            ) : (
              <View>
                <View
                  style={{
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    height: 500,
                  }}>
                  <Image
                    style={{ width: 200, height: 200 }}
                    source={require('../../img/rohibit.png')}></Image>
                  <Text style={{ fontSize: 28, marginTop: 20 }}>暫未有聊天記錄</Text>
                  {/* <Text style={{ fontSize: 22, marginTop: 10 }}>
            立即使用Helping師傅體驗專業服務
          </Text> */}
                </View>
              </View>)}
          </ScrollView>

        </SafeAreaView>
      )}
    </>

  );
};

export default ChatListScreen;
