import React, { useEffect, useState } from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
  SafeAreaView,
  RefreshControl,
  Linking,
  ImageBackground,
  Modal
} from 'react-native';
import { Icon } from 'react-native-elements';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { fonts } from 'react-native-elements/dist/config';
import { color } from 'react-native-elements/dist/helpers';
import { TabView, SceneMap } from 'react-native-tab-view';
import { useIsFocused } from '@react-navigation/native';
import axios from '../../component/AxiosNet';
import { getUniqueId } from 'react-native-device-info';
import { sliderWidth } from '../../utils/style';
// const [list, setList] = useState('');
import useJPush from '../Hooks/useJPush';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SearchScreen = ({ route, navigation }) => {

  // useJPush();
  // console.log('getUniqueId' + getUniqueId());
  // const [order, setOrder] = useState();
  const SLIDER_WIDTH = Dimensions.get('window').width;
  const SLIDER_HEIGHT = Dimensions.get('window').height;
  const SLIDER_WIDTH2 = Dimensions.get('window').width / 2.2;
  const SLIDER_WIDTH3 = Dimensions.get('window').width / 3.3;
  const [showRoute, setshowRoute] = useState('1');
  const [order, setOrder] = useState('');
  const [newordernumber, setNewOrderNumber] = useState('0');
  const [data1, setData1] = useState('');
  const [data2, setData2] = useState('');
  const [data3, setData3] = useState('');
  const [isLoading, seIsLoading] = useState(true);
  const isFocused = useIsFocused();
  const [number, setnumber] = useState('');
  const [allnumber, setAllnumber] = useState('');
  const [level, setLevel] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  async function fetchMyAPI() {
    // 若为下拉刷新触发，先设置refreshing为true（显示刷新动画）
    if (refreshing) setRefreshing(true);

    try {
      var uid = await AsyncStorage.getItem('loginuid');
      const orderRes1 = await axios.get('Apps/getMosterOrder1', {
        params: { uid: uid },
      });
      const orderRes2 = await axios.get('Apps/getMosterOrder2', {
        params: { uid: uid },
      });
      const orderRes3 = await axios.get('Apps/getMosterOrder3', {
        params: { uid: uid },
      });
      if (orderRes1.data.code == 200) {
        // 过滤状态为0的数据（新柯打）
        console.log(123)
        const filterData1 = orderRes1.data.data.filter(item => item.status == '0');
        setData1(filterData1);
        setNewOrderNumber(filterData1.length);
      }
      // 过滤状态为1的数据（进行中）
      if (orderRes2.data.code == 200) {
        const filterData2 = orderRes2.data.data.filter(item => item.status == '1');
        setData2(filterData2);
      }
      if (orderRes3.data.code == 200) {
        // 过滤状态为2/3的数据（已完成）
        const filterData3 = orderRes3.data.data.filter(item => item.status == '2' || item.status == '3' || item.status == '4');
        setData3(filterData3);
      }
      // 获取用户报价上限数据
      const userRes = await axios.post('Apps/GetUser', { uid: uid });
      // alert(JSON.stringify(userRes.data.data))
      if (userRes) {
        setnumber(userRes.data.data.number || '0');
        setAllnumber(userRes.data.data.allnumber || '0');
        setLevel(userRes.data.data.level || '0');
      }

      const OrderAndUserNumber = await axios.get('Apps/OrderAndUserNumber').catch(error => {
      });

      if ((OrderAndUserNumber.data.androidmasterversion != 10) && (OrderAndUserNumber.data.androidmasterversion != 11)) {
        setModalVisible(true)
      }
    } catch (error) {
      console.log('数据请求失败:', error);
      // Alert.alert('提示', '數據加載失敗，請稍後再試');
    } finally {
      // 无论成功失败，都关闭加载状态和刷新动画
      seIsLoading(false);
      setRefreshing(false); // 关闭下拉刷新动画
    }
  }

  // 4. 下拉刷新触发函数（调用fetchMyAPI重新获取数据）
  const onRefresh = async () => {
    setRefreshing(true); // 先显示刷新动画
    await fetchMyAPI(); // 重新请求数据
  };

  // 页面初始加载/重新聚焦时获取数据
  useEffect(() => {
    seIsLoading(true);
    fetchMyAPI();
  }, [isFocused]);

  const [list, setList] = useState('');
  const FirstRoute = () => {
    return (
      <View style={{ alignItems: 'center' }}>
        <View style={{ marginTop: 10 }}>
          <View
            style={{
              width: sliderWidth,
              height: 1,
              backgroundColor: '#1F0B71',
            }}
          />
          <View
            style={{ width: sliderWidth, alignItems: 'center', flexDirection: 'row', height: 40, padding: 10, marginLeft: 25 }}>
            {/* 可用報價次數 */}
            <Image style={{ width: 120, height: 26 }} source={require('../../img/valuenumber.png')}>

            </Image>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 10, top: -3 }}>: </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 208, marginLeft: 20 }}>
              <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 5, top: -1,color:'#010101' }}>{number}</Text> 
              <Text style={{ fontSize: 13, top: 2, marginRight: 20,color:'#010101' }}>每日00:00更新 (不累積)</Text>
            </View>
            {/* <Text
              style={{
                color: '#010101',
                fontSize: 15,
                fontWeight: 'bold',
                marginLeft: 18,
              }}>
              每日報價上限: ({number}/{allnumber})
            </Text> */}
          </View>

          <View
            style={{
              width: sliderWidth,
              height: 1,
              backgroundColor: '#1F0B71',
            }}
          />
          <View
            style={{ width: sliderWidth, alignItems: 'center', flexDirection: 'row', height: 40, padding: 10, marginLeft: 25 }}>
            {/* 新柯打數量 */}
            <Image style={{ width: 120, height: 24 }} source={require('../../img/newordernumber.png')}>

            </Image>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 10, top: -3 }}>: </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 204, marginLeft: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold',color:'#010101'  }}>{newordernumber}</Text>
              <View style={{flexDirection:'row',alignItems:'center',marginRight:17 ,}}>
           
                <Text style={{ fontSize: 13,color:'#010101' }}>新柯打最多顯示</Text>
                <Text style={{ fontSize: 13,fontWeight:'bold',color:'#010101' }}>96</Text>
                <Text>小時</Text>
              </View>
            </View>
          </View>
          <View
            style={{
              width: sliderWidth,
              height: 1,
              backgroundColor: '#1F0B71',
            }}
          />
          {/* 有效會員級別 */}
          <View
            style={{ width: sliderWidth, alignItems: 'center', flexDirection: 'row', height: 40, padding: 10, marginLeft: 25 }}>
            <Image style={{  width: 120, height: 22}} source={require('../../img/menberlevel.png')}>
            </Image>
            <Text style={{ fontSize: 20, fontWeight: 'bold', marginLeft: 10, top: -3 }}>: </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 210, marginLeft: 20 }}>
              {level == 0 && (
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 114 }}>
                  <Image style={{ width: 40, height: 26 }} source={require('../../img/level0.png')}></Image>
                  <Text style={{ fontSize: 13, top: 2, color: '#010101', marginRight: 9 }}>註冊會員</Text>
                </View>
              )}
              {level == 1 && (
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 114 }}>
                  <Image style={{ width: 40, height: 26 }} source={require('../../img/level1.png')}></Image>
                  <Text style={{ fontSize: 13, top: 2, color: '#010101', marginRight: 8 }}>普通會員</Text>
                </View>
              )}
              {level == 2 && (
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: 114 }}>
                  <Image style={{ width: 40, height: 26 }} source={require('../../img/level2.png')}></Image>
                  <Text style={{ fontSize: 13, top: 2, color: '#010101', marginRight: 8 }}>黃金會員</Text>
                </View>
              )}
            </View>
          </View>
          {/* <View
            style={{ width: sliderWidth, justifyContent: 'center', height: 30 }}>
            <Text
              style={{
                color: '#010101',
                fontSize: 15,
                fontWeight: 'bold',
                marginLeft: 18,
              }}>
              新柯打數量: {newordernumber}
            </Text>
          </View> */}
          {/* <View style={{ width: sliderWidth, height: 1, backgroundColor: '#1F0B71' }}></View> */}
          {/* <View style={{ width: sliderWidth, height: 30, flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: '#010101', fontSize: 15, fontWeight: 'bold', marginLeft: 3, }}>
              現有鑽石:  0
            </Text>
            <Image
              style={{ width: 24, height: 24, marginLeft: 5 }}
              source={require('../../img/diamond.png')}></Image>
          </View> */}
          <View
            style={{
              width: sliderWidth,
              height: 1,
              backgroundColor: '#1F0B71',
            }}
          />
        </View>
        {/* order data */}
        <ScrollView
          style={{ width: sliderWidth }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing} // 控制刷新动画是否显示
              onRefresh={onRefresh} // 下拉触发的函数
              tintColor="#ff914b" // 刷新动画颜色（适配你的主题色）
              title="刷新中..." // 刷新时显示的文字（可选）
              titleColor="#ff914b" // 文字颜色
            />
          }>
          {data1.length > 0 ? (
            <SafeAreaView>
              <View style={{ alignItems: 'center' }}>
                {data1.map(item => (
                  <TouchableOpacity
                    onPress={() => {
                      navigation.push('SearchDetail', {
                        id: item.id,
                        send_user_id: item.uid,
                        status: item.status,
                        item_name: item.item_name,
                        contact: item.name + '(' + item.phone + ')',
                        location: item.location,
                        address: item.address,
                        desc: item.desc,
                        status: item.status,
                        addDate: item.addDate,
                        out_trade_no: item.out_trade_no,
                        name: item.name,
                        phone: item.phone,
                        phone_icon: item.phone_icon,
                        height: 450,
                      });
                    }}>
                    <View
                      style={{
                        flexDirection: 'column',
                        padding: 6,
                        marginTop: 8,
                        backgroundColor: '#ffffff',

                        borderColor: '#ff914b',
                        borderWidth: 1,
                        width: sliderWidth - 24,
                        // borderWidth: 1,
                        // shadowColor: '#000',
                        // shadowOffset: { width: 0, height: 1 },
                        // shadowOpacity: 0.8,
                        // shadowRadius: 1,
                        // borderRadius: 6,
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          margin: 8,
                        }}>
                        <Text
                          style={{
                            color: 'red',
                            fontSize: 22,
                            fontWeight: 'bold',
                          }}>
                          {item.item_name}
                        </Text>
                        <View
                          style={{
                            justifyContent: 'center',
                            alignItems: 'center',
                            // backgroundColor: '#ff914b',
                            height: 30,
                            width: 100,

                          }}>
                          {/* <Text
                            style={{
                              color: '#ffffff',
                              fontSize: 20,
                              fontWeight: 'bold',
                            }}>
                            新柯打
                          </Text> */}

                          <Image
                            source={require('../../img/neworder.png')}
                            style={{ width: 120, height: 36 }}
                            resizeMode='contain'
                          ></Image>
                        </View>
                      </View>
                      <View style={{ flexDirection: 'row', left: -10, alignItems: 'center' }}>
                        <Image
                          source={require('../../img/location.png')}
                          style={{ width: 60, height: 32 }}
                          resizeMode='contain'
                        ></Image>
                        <Text
                          numberOfLines={1}
                          style={{
                            margin: 8,
                            color: '#2196f3',
                            fontSize: 20,
                            fontWeight: 'bold',
                            left: -12,
                            width: '85%'
                          }}>
                          {item.location} - {item.address}
                        </Text>
                      </View>

                      <View style={{ margin: 8 }}>
                        <View style={{ flexDirection: 'row', left: -15, alignItems: 'center', width: '88%' }}>
                          <Image
                            source={require('../../img/desc.png')}
                            style={{ width: 60, height: 32 }}
                            resizeMode='contain'
                          ></Image>
                          <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%' }}>
                            <Text
                              style={{
                                color: '#3f3f3f',
                                fontSize: 20,
                                fontWeight: 'bold',
                                marginTop: 4,
                                left: -7,
                                width: '80%',

                                // 与"內容:"保持一点距离
                              }}
                              numberOfLines={2} // 限制最多显示2行
                              ellipsizeMode="tail">
                              {item.desc ? item.desc : '未有提供'}
                            </Text>
                            <Image
                              source={require('../../img/rightenter.png')}
                              style={{ width: 60, height: 40, left: 12 }}
                              resizeMode='contain'
                            ></Image>
                          </View>
                        </View>
                        {/* 如果内容超过两行，显示"更多内容"提示 */}
                        {item.desc && (
                          <Text
                            style={{
                              color: '#2196f3',
                              fontSize: 16,
                              marginTop: 4,
                              left: 38
                            }}>
                            ...更多內容
                          </Text>
                        )}
                      </View>

                      {/* <Text
                              style={{
                                color: '#3f3f3f',
                                fontSize: 20,
                                fontWeight: 'bold',
                                marginLeft: 8
                              }}>
                              師傅: 配對中
                            </Text> */}

                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          margin: 8,
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                        <Image
                          source={require('../../img/calendars.png')}
                          style={{ width: 32, height: 26 }}
                          resizeMode='contain'
                        ></Image>
                        <Text
                          style={{
                            color: '#3f3f3f',
                            fontSize: 17,
                            fontWeight: 'bold',
                            left: -32
                          }}>
                          {item.addDate}
                        </Text>
                        <Text style={{color:'#010101'}} >單號: {item.out_trade_no}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </SafeAreaView>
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
                  source={require('../../img/rohibit.png')}
                />
                <Text style={{ fontSize: 28, marginTop: 20 }}>暫未有柯打</Text>
                {/* <Text style={{ fontSize: 22, marginTop: 10 }}>
                  立即使用Helping師傅體驗專業服務
                </Text> */}
              </View>
            </View>
          )}
          <View style={{ height: 120 }}>
            <></>
          </View>
        </ScrollView>
        {/* order data */}
      </View >
    );
  };
  const SecondRoute = () => (
    <View>
      <View
        style={{
          padding: 10,
          marginTop: 8,
          height: 48,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 8,
          borderColor: '#010101',
          borderWidth: 1,
          width: sliderWidth - 24,
          flexDirection: 'row',
        }}>
        <Image
          style={{ width: 28, height: 28, marginRight: 3 }}
          source={require('../../img/alert.png')}
        />
        <Text style={{ color: '#010101', fontSize: 15, fontWeight: 'bold' }}>
          正在與用户商議中 或 服務正在進行中
        </Text>
      </View>
      {/* order data */}
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing} // 控制刷新动画是否显示
            onRefresh={onRefresh} // 下拉触发的函数
            tintColor="#ff914b" // 刷新动画颜色（适配你的主题色）
            title="刷新中..." // 刷新时显示的文字（可选）
            titleColor="#ff914b" // 文字颜色
          />
        }>
        {data2.length > 0 ? (
          <SafeAreaView>
            {data2.map(item => (
              <TouchableOpacity
                onPress={() => {
                  navigation.push('SearchDetail', {
                    item_name: item.item_name,
                    contact: item.name + '(' + item.phone + ')',
                    location: item.location,
                    status: item.status,
                    address: item.address,
                    desc: item.desc,
                    status: item.status,
                    addDate: item.addDate,
                    out_trade_no: item.out_trade_no,
                    name: item.name,
                    phone: item.phone,
                    phone_icon: item.phone_icon,
                    height: 450,

                  });
                }}>
                <View
                  style={{
                    flexDirection: 'column',
                    padding: 6,
                    marginTop: 8,

                    backgroundColor: '#ffffff',

                    borderColor: '#ff914b',
                    borderWidth: 1,
                    width: sliderWidth - 24,
                    // borderWidth: 1,
                    // shadowColor: '#000',
                    // shadowOffset: { width: 0, height: 1 },
                    // shadowOpacity: 0.8,
                    // shadowRadius: 1,
                    // borderRadius: 6,
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      margin: 8,
                    }}>
                    <Text
                      style={{
                        color: 'red',
                        fontSize: 22,
                        fontWeight: 'bold',
                      }}>
                      {item.item_name}
                    </Text>
                    <View
                      style={{
                        justifyContent: 'center',
                        alignItems: 'center',
                        // backgroundColor: '#ff914b',
                        height: 30,
                        width: 100,

                      }}>
                      {/* <Text
                            style={{
                              color: '#ffffff',
                              fontSize: 20,
                              fontWeight: 'bold',
                            }}>
                            新柯打
                          </Text> */}

                      <Image
                        source={require('../../img/working.png')}
                        style={{ width: 120, height: 36 }}
                        resizeMode='contain'
                      ></Image>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', left: -10, alignItems: 'center' }}>
                    <Image
                      source={require('../../img/location.png')}
                      style={{ width: 60, height: 32 }}
                      resizeMode='contain'
                    ></Image>
                    <Text
                      numberOfLines={1}
                      style={{
                        margin: 8,
                        color: '#2196f3',
                        fontSize: 20,
                        fontWeight: 'bold',
                        left: -12
                      }}>
                      {item.location} - {item.address}
                    </Text>
                  </View>

                  <View style={{ margin: 8 }}>
                    <View style={{ flexDirection: 'row', left: -15, alignItems: 'center', width: '88%' }}>
                      <Image
                        source={require('../../img/desc.png')}
                        style={{ width: 60, height: 32 }}
                        resizeMode='contain'
                      ></Image>
                      <Text
                        style={{
                          color: '#3f3f3f',
                          fontSize: 20,
                          fontWeight: 'bold',
                          marginTop: 4,
                          left: -7
                          // 与"內容:"保持一点距离
                        }}
                        numberOfLines={2} // 限制最多显示2行
                        ellipsizeMode="tail">
                        {item.desc ? item.desc : '未有提供'}
                      </Text>
                    </View>
                    {/* 如果内容超过两行，显示"更多内容"提示 */}
                    {item.desc && (
                      <Text
                        style={{
                          color: '#2196f3',
                          fontSize: 16,
                          marginTop: 4,
                          left: 38
                        }}>
                        ...更多內容
                      </Text>
                    )}
                  </View>

                  {/* <Text
                              style={{
                                color: '#3f3f3f',
                                fontSize: 20,
                                fontWeight: 'bold',
                                marginLeft: 8
                              }}>
                              師傅: 配對中
                            </Text> */}

                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      margin: 8,
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                    <Image
                      source={require('../../img/calendars.png')}
                      style={{ width: 32, height: 26 }}
                      resizeMode='contain'
                    ></Image>
                    <Text
                      style={{
                        color: '#3f3f3f',
                        fontSize: 17,
                        fontWeight: 'bold',
                        left: -32
                      }}>
                      {item.addDate}
                    </Text>
                    <Text style={{color:'#010101'}}>單號: {item.out_trade_no}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </SafeAreaView>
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
                source={require('../../img/rohibit.png')}
              />
              <Text style={{ fontSize: 28, marginTop: 20 }}>暫未有柯打</Text>
            </View>
          </View>
        )}
        <View style={{ height: 120 }}>
          <></>
        </View>
      </ScrollView>
      {/* order data */}
    </View>
  );
  const ThirdRoute = () => (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          padding: 10,
          marginTop: 8,
          height: 48,
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 8,
          borderColor: '#010101',
          borderWidth: 1,
          width: sliderWidth - 24,
          flexDirection: 'row',
        }}> 
        <Image
          style={{ width: 28, height: 28, marginLeft: 3 }}
          source={require('../../img/right.png')}
        />
        <Text style={{ color: '#010101', fontSize: 15, fontWeight: 'bold' }}>
          只顯示3個月內的柯打
        </Text>
      </View>
      {/* order data */}
      <ScrollView
        style={{ width: sliderWidth }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing} // 控制刷新动画是否显示
            onRefresh={onRefresh} // 下拉触发的函数
            tintColor="#ff914b" // 刷新动画颜色（适配你的主题色）
            title="刷新中..." // 刷新时显示的文字（可选）
            titleColor="#ff914b" // 文字颜色
          />
        }>
        {data3.length > 0 ? (
          <SafeAreaView>
            <View style={{
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              {data3.map(item => (
                <TouchableOpacity
                  onPress={() => {
                    navigation.push('SearchDetail', {
                      item_name: item.item_name,
                      contact: item.name + '(' + item.phone + ')',
                      location: item.location,
                      status: item.status,
                      address: item.address,
                      desc: item.desc,
                      status: item.status,
                      addDate: item.addDate,
                      out_trade_no: item.out_trade_no,
                      name: item.name,
                      phone: item.phone,
                      phone_icon: item.phone_icon,
                      height: 450,


                    });
                  }}>
                  <View
                    style={{
                      flexDirection: 'column',
                      padding: 6,
                      marginTop: 8,
                      backgroundColor: '#ffffff',

                      borderColor: '#ff914b',
                      borderWidth: 1,
                      width: sliderWidth - 24,
                      // borderWidth: 1,
                      // shadowColor: '#000',
                      // shadowOffset: { width: 0, height: 1 },
                      // shadowOpacity: 0.8,
                      // shadowRadius: 1,
                      // borderRadius: 6,
                    }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        margin: 8,
                      }}>
                      <Text
                        style={{
                          color: 'red',
                          fontSize: 22,
                          fontWeight: 'bold',
                        }}>
                        {item.item_name}
                      </Text>
                      <View
                        style={{
                          justifyContent: 'center',
                          alignItems: 'center',
                          // backgroundColor: '#ff914b',
                          height: 30,
                          width: 100,

                        }}>
                        {/* <Text
                            style={{
                              color: '#ffffff',
                              fontSize: 20,
                              fontWeight: 'bold',
                            }}>
                            新柯打
                          </Text> */}
                        <Image
                          source={item.status === '3'
                            ? require('../../img/complete.png')
                            : require('../../img/cancel.png')
                          }
                          style={{ width: 120, height: 36 }}
                          resizeMode='contain'
                        />
                      </View>
                    </View>
                    <View style={{ flexDirection: 'row', left: -10, alignItems: 'center' }}>
                      <Image
                        source={require('../../img/location.png')}
                        style={{ width: 60, height: 32 }}
                        resizeMode='contain'
                      ></Image>
                      <Text
                        numberOfLines={1}
                        style={{
                          margin: 8,
                          color: '#2196f3',
                          fontSize: 20,
                          fontWeight: 'bold',
                          left: -12
                        }}>
                        {item.location} - {item.address}
                      </Text>
                    </View>

                    <View style={{ margin: 8 }}>
                      <View style={{ flexDirection: 'row', left: -15, alignItems: 'center', width: '88%' }}>
                        <Image
                          source={require('../../img/desc.png')}
                          style={{ width: 60, height: 32 }}
                          resizeMode='contain'
                        ></Image>
                        <Text
                          style={{
                            color: '#3f3f3f',
                            fontSize: 20,
                            fontWeight: 'bold',
                            marginTop: 4,
                            left: -7
                            // 与"內容:"保持一点距离
                          }}
                          numberOfLines={2} // 限制最多显示2行
                          ellipsizeMode="tail">
                          {item.desc ? item.desc : '未有提供'}
                        </Text>
                      </View>
                      {/* 如果内容超过两行，显示"更多内容"提示 */}
                      {item.desc && (
                        <Text
                          style={{
                            color: '#2196f3',
                            fontSize: 16,
                            marginTop: 4,
                            left: 38
                          }}>
                          ...更多內容
                        </Text>
                      )}
                    </View>

                    {/* <Text
                              style={{
                                color: '#3f3f3f',
                                fontSize: 20,
                                fontWeight: 'bold',
                                marginLeft: 8
                              }}>
                              師傅: 配對中
                            </Text> */}

                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        margin: 8,
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                      <Image
                        source={require('../../img/calendars.png')}
                        style={{ width: 32, height: 26 }}
                        resizeMode='contain'
                      ></Image>
                      <Text
                        style={{
                          color: '#3f3f3f',
                          fontSize: 17,
                          fontWeight: 'bold',
                          left: -32
                        }}>
                        {item.addDate}
                      </Text>
                      <Text style={{color:'#010101'}}>單號: {item.out_trade_no}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </SafeAreaView>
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
                source={require('../../img/rohibit.png')}
              />
              <Text style={{ fontSize: 28, marginTop: 20 }}>暫未有柯打</Text>
            </View>
          </View>
        )}
        <View style={{ height: 120 }}>
          <></>
        </View>
      </ScrollView>
      {/* order data */}
    </View>
  );

  return (
    <>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.6)',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <View style={{
            width: '85%',
            backgroundColor: '#fff',
            borderRadius: 20,
            padding: 25,
            alignItems: 'center',
          }}>
            <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 10, color: '#010101' }}>
              更新版本
            </Text>
            <Text style={{ fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 25 }}>
              最新版本的應用程式現在可以下載！
            </Text>

            <View style={{ flexDirection: 'row', gap: 15 }}>

              {/* 立即更新 */}
              <TouchableOpacity
                onPress={() => {
                  Linking.openURL('https://apps.apple.com/us/app/id6746785163') // 可改成你的下载链接
                }}
                style={{
                  paddingHorizontal: 20,
                  paddingVertical: 12,
                  borderRadius: 10,
                  backgroundColor: '#002160',
                }}>
                <Text style={{ fontSize: 16, color: '#fff' }}>立即更新</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
      {isLoading ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{ marginTop: '40%' }}
          />
        </View>
      ) : (
        <View
          style={{
            alignItems: 'center',
            backgroundColor: '#ffffff',
            // marginTop: 15,
          }}>
          <View style={{ flexDirection: 'row', marginTop: 15 }}>
            {showRoute == 1 ? (
              <TouchableOpacity
                onPress={() => setshowRoute('1')}
              >
                <ImageBackground source={require('../../img/red.png')} style={{
                  width: SLIDER_WIDTH3 - 5,
                  height: 36,
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 2,
                }}>
                  <Text
                    style={{ color: '#ffffff', fontSize: 20, fontWeight: 'bold' }}>
                    新柯打
                  </Text>
                </ImageBackground>

              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  onPress={() => setshowRoute('1')}
                >
                  <ImageBackground source={require('../../img/black.png')} style={{
                    width: SLIDER_WIDTH3 - 5,
                    height: 36,
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: 2,
                  }}>
                    <Text
                      style={{
                        color: '#ffffff',
                        fontSize: 20,
                        fontWeight: 'bold',
                      }}>
                      新柯打
                    </Text>
                  </ImageBackground>
                </TouchableOpacity>
              </>
            )}

            {showRoute == 2 ? (
              <TouchableOpacity
                onPress={() => setshowRoute('2')}
              >
                <ImageBackground source={require('../../img/red.png')} style={{
                  width: SLIDER_WIDTH3 - 5,
                  height: 36,
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 2,
                }}>
                  <Text
                    style={{ color: '#ffffff', fontSize: 20, fontWeight: 'bold' }}>
                    進行中
                  </Text>
                </ImageBackground>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  onPress={() => setshowRoute('2')}
                >
                  <ImageBackground source={require('../../img/black.png')} style={{
                    width: SLIDER_WIDTH3 - 5,
                    height: 36,
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: 2,
                  }}>
                    <Text
                      style={{
                        color: '#ffffff',
                        fontSize: 20,
                        fontWeight: 'bold',
                      }}>
                      進行中
                    </Text>
                  </ImageBackground>
                </TouchableOpacity>
              </>
            )}
            {showRoute == 3 ? (
              <TouchableOpacity
                onPress={() => setshowRoute('3')}
              >
                <ImageBackground source={require('../../img/red.png')} style={{
                  width: SLIDER_WIDTH3 - 5,
                  height: 36,
                  justifyContent: 'center',
                  alignItems: 'center',
                  margin: 2,
                }}>
                  <Text
                    style={{ color: '#ffffff', fontSize: 20, fontWeight: 'bold' }}>
                    柯打記錄
                  </Text>
                </ImageBackground>
              </TouchableOpacity>
            ) : (
              <>
                <TouchableOpacity
                  onPress={() => setshowRoute('3')}
                >
                  <ImageBackground source={require('../../img/black.png')} style={{
                    width: SLIDER_WIDTH3 - 5,
                    height: 36,
                    justifyContent: 'center',
                    alignItems: 'center',
                    margin: 2,
                  }}>
                    <Text
                      style={{
                        color: '#ffffff',
                        fontSize: 20,
                        fontWeight: 'bold',
                      }}>
                      柯打記錄
                    </Text>
                  </ImageBackground>
                </TouchableOpacity>
              </>
            )}
          </View>
          {showRoute == 1 ? <FirstRoute /> : <></>}
          {showRoute == 2 ? <SecondRoute /> : <></>}
          {showRoute == 3 ? <ThirdRoute /> : <></>}
        </View>
      )}
    </>
  );
};

export default SearchScreen;
