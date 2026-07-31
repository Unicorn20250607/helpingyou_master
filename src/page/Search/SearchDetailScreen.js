import React, { useEffect, useState } from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  BackHandler,
  Dimensions,
  ActivityIndicator,
  ScrollView,
  Modal,
  Alert,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Ionicons from 'react-native-vector-icons/Ionicons';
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
import ImageViewer from 'react-native-image-zoom-viewer';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SearchDetailScreen = ({ route, navigation }) => {
  
  const IS_IOS = Platform.OS === 'ios';
  const SLIDER_WIDTH = Dimensions.get('window').width;
  const SLIDER_HEIGHT = Dimensions.get('window').height;
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const isFocused = useIsFocused();
  const [modal, setmodal] = useState(false);
  const [order, setOrder] = useState('');
  const [detail, setDetail] = useState('');
  const [status, setStatus] = useState(route.params.status);
  const [isLoading, seIsLoading] = useState(true);
  const [listData, setListData] = useState([]);

const fetchDetailData = async () => {
    try {
      const orderRes = await axios.get('Apps/getMosterOrder', {
        params: {
          out_trade_no: route.params.out_trade_no,
        },
      });
      if (orderRes) {
        setOrder(orderRes.data.data);

        // 核心逻辑：解析order[0].request并设置为listData
        const orderData = orderRes.data.data;
        let requestData = [];

        // 处理数据存在的情况
        if (orderData && orderData.length > 0 && orderData[0]?.request) {
          const rawRequest = orderData[0].request;

          // 兼容request的不同格式（数组/JSON字符串/普通字符串）
          if (Array.isArray(rawRequest)) {
            requestData = rawRequest;
          } else if (typeof rawRequest === 'string') {
            // 尝试解析JSON字符串
            try {
              requestData = JSON.parse(rawRequest);
            } catch (e) {
              // 解析失败则按逗号分割
              requestData = rawRequest.split(',').map(item => item.trim());
            }
          }
        }

        // 过滤空值，确保列表无空项
        const filteredData = requestData.filter(item => item && item.trim() !== '');
        // 设置最终的列表数据（无数据时显示提示）
        setListData(filteredData.length > 0 ? filteredData : ['暫無特殊要求']);
        console.log('解析后的request数据:', filteredData);
      }

      const master_user_id = await AsyncStorage.getItem('loginuid');
      const getDetailRes = await axios.get('Apps/getDetail', {
        params: {
          out_trade_no: route.params.out_trade_no,
          master_user_id: master_user_id,
        },
      });
      if (getDetailRes) {
        setDetail(getDetailRes.data.data);
      }
    } catch (error) {
      console.error('获取详情数据失败:', error);
      // 异常时设置默认提示
      setListData(['暫無特殊要求']);
    }
  };

  async function ConfirmOrder() {
    Alert.alert('報價', '請問你是否參與報價\n*即將開始與客户聯絡*', [
      {
        text: '否',
        style: 'cancel',
      },
      {
        text: '是',
        onPress: async () => {
          seIsLoading(true);
          try {
            const master_user_id = await AsyncStorage.getItem('loginuid');

            if (!master_user_id) {
              Alert.alert('提示', '未取得使用者訊息，請重新登入', [
                { text: '明白' },
              ]);
              seIsLoading(false);
              return;
            }

            const response = await axios.post('Apps/addMonsterOrder_new2', {
              out_trade_no: route.params.out_trade_no,
              send_user_id: route.params.send_user_id,
              master_user_id: master_user_id,
              version: 4,
              platform: 'ios'
            });

            if (response.data.code == 200) {
              await fetchDetailData();
              Alert.alert('成功連接', '請主動致電客戶了解情況及報價', [
                { text: '明白' },
              ]);
            } else if (response.data.code == 202) {
              await fetchDetailData();
              const date = response.data.addDate;

              const calculateCountdown = (baseDate) => {
                const baseTime = new Date(baseDate).getTime();
                const targetTime = baseTime + 2 * 60 * 60 * 1000;
                const now = new Date().getTime();
                const diff = targetTime - now;

                if (diff <= 0) return "立即";

                const hours = Math.floor(diff / (1000 * 60 * 60));
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);

                return `${hours}小時${minutes}分鐘${seconds}秒`;
              };

              const countdownText = calculateCountdown(date);
              Alert.alert('暫時未能報價', `💡${countdownText}後再嘗試報價\n🌟黃金會員優先報價`, [
                {
                  text: '明白',
                  style: 'cancel',
                },
                {
                  text: '聯絡客服',
                  onPress: async () => {
                    Linking.openURL('whatsapp://send?phone=+85261237080')
                  }
                }
              ]);
            } else if (response.data.code == 203) {
              Alert.alert('未能報價', '當日報價限額已用盡。\n可聯絡客戶查詢額外報價收費', [
                {
                  text: '明白',
                  style: 'cancel',
                },
                {
                  text: '聯絡客服',
                  onPress: async () => {
                    Linking.openURL('whatsapp://send?phone=+85261237080')
                  }
                }
              ]);
            } else {
              Alert.alert('提示', response.data.msg || '操作失敗', [
                { text: '明白' },
              ]);
            }
          } catch (error) {
            console.error('報價請求失敗:', error);
            Alert.alert('提示', '網絡異常，請稍候再試', [{ text: '明白' }]);
          } finally {
            seIsLoading(false);
          }
        },
      },
    ]);
  }

  async function GiveUpOrder() {
    Alert.alert('提示', '是否放棄柯打', [
      {
        text: '否',
        style: 'cancel',
      },
      {
        text: '是',
        onPress: async () => {
          seIsLoading(true);
          try {
            const master_user_id = await AsyncStorage.getItem('loginuid');
            await axios.post('Apps/changestatus', {
              out_trade_no: route.params.out_trade_no,
              send_user_id: route.params.send_user_id,
              master_user_id: master_user_id,
              status: 2,
            });

            Alert.alert('成功', '已放棄柯打', [{ text: '明白' }]);
            setTimeout(() => {
              navigation.pop();
            }, 1200);
          } catch (error) {
            console.error('放弃订单失败:', error);
            Alert.alert('提示', '操作失敗，請稍候再試', [{ text: '明白' }]);
          } finally {
            seIsLoading(false);
          }
        },
      },
    ]);
  }

  async function CompleteOrder() {
    Alert.alert('提示', '是否完成柯打', [
      {
        text: '否',
        style: 'cancel',
      },
      {
        text: '是',
        onPress: async () => {
          seIsLoading(true);
          try {
            const master_user_id = await AsyncStorage.getItem('loginuid');
            await axios.post('Apps/changestatus', {
              out_trade_no: route.params.out_trade_no,
              send_user_id: route.params.send_user_id,
              master_user_id: master_user_id,
              status: 3,
            });

            Alert.alert('成功', '已完成柯打', [{ text: '明白' }]);
            setTimeout(() => {
              navigation.pop();
            }, 1200);
          } catch (error) {
            console.error('完成订单失败:', error);
            Alert.alert('提示', '操作失敗，請稍候再試', [{ text: '明白' }]);
          } finally {
            seIsLoading(false);
          }
        },
      },
    ]);
  }

  // 构建图片数组
  const images = [];
  if (order && order.length > 0) {
    if (order[0]?.selectedImage1) images.push({ url: order[0].selectedImage1 });
    if (order[0]?.selectedImage2) images.push({ url: order[0].selectedImage2 });
    if (order[0]?.selectedImage3) images.push({ url: order[0].selectedImage3 });
  }

  console.log('order[0].request:', order && order.length > 0 ? order[0].request : '无数据');

  useEffect(() => {
    seIsLoading(true);
    try {
      fetchDetailData().then(() => seIsLoading(false));
    } catch (e) {
      console.log(e);
      seIsLoading(false);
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
        <View
          style={{ flex: 1, height: SLIDER_HEIGHT, backgroundColor: '#ffffff' }}>
          <ScrollView style={{ backgroundColor: '#ffffff' }}>
          <View
              style={{
                // marginTop: 3,
                backgroundColor: '#ff9800',
                height: 40,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 10,
              }}>
              <Text
                style={{
                  color: '#ffffff',
                  margin: 6,
                  fontSize: 16,
                  fontWeight: 'bold',
                }}>
                {route.params.item_name}{' '}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Image
                  source={require('../../img/calendars.png')}
                  style={{ width: 42, height: 24 }}
                  resizeMode='contain'
                ></Image>
                <Text
                  style={{
                    color: '#ffffff',
                    margin: 6,
                    marginLeft: 2,
                    fontSize: 16,
                    fontWeight: 'bold',
                  }}>
                  {route.params.addDate}{' '}
                </Text>
              </View>
            </View>
            <View
              style={{
                backgroundColor: '#ffffff',
                // height: route.params.height,
              }}>
              {/* <View style={{ backgroundColor: 'red', padding: 10, marginBottom: 10 }}>
                <Text style={{ textAlign: 'center', color: '#ffffff', fontWeight: 'bold', fontSize: 18 }}>已報價！現在可聯繫用戶協商服務細節</Text>
              </View> */}

              {detail.quote == 1 && status == '0' && (
                <>
                  <View
                    style={{
                      backgroundColor: 'red',
                      padding: 10,
                      marginBottom: 10,
                      width: sliderWidth,
                    }}>
                    <Text
                      style={{
                        textAlign: 'center',
                        color: '#ffffff',
                        fontWeight: 'bold',
                        fontSize: 18,
                      }}>
                      已報價！現在可聯繫用戶協商服務細節
                    </Text>
                  </View>
                  <View style={{ alignItems: 'center', marginBottom: 10 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: sliderWidth,
                        height: 60,
                        borderWidth: 1,
                        borderColor: '#b5b5b5',
                        backgroundColor: '#ffffff',
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          marginLeft: 10,
                        }}>
                        <View>
                          <FontAwesome
                            name="user"
                            style={{
                              fontSize: 42,
                              color: '#002160',
                            }}
                          />
                        </View>
                        <View style={{ flexDirection: 'column', marginLeft: 10 }}>
                          <Text style={{ fontSize: 18, color: '#010101' }}>
                            {route.params.name}
                          </Text>
                          <Text style={{ fontSize: 18, color: '#010101' }}>
                            {route.params.phone}
                          </Text>
                        </View>
                      </View>
                      <View style={{ flexDirection: 'row', marginRight: 10 }}>
                      <TouchableOpacity
                          onPress={() => {
                            navigation.navigate('SearchChatScreen', {
                              screen: 'SearchChatScreen',
                              params: {
                                customer_user_id: detail.customer_user_id,
                                master_user_id: detail.master_user_id,
                                room_id: detail.room_id,
                                master_name: detail.receive_user_name,
                                item_name: detail.name,
                                out_trade_no: detail.out_trade_no,
                              },
                            })
                          }}>

                          <AntDesign style={{ fontSize: 36, color: '#ff9800', margin: 5 }} name='message1'></AntDesign>
                        </TouchableOpacity>

                        {route.params.phone_icon == '1' ? (
                          <TouchableOpacity onPress={() => Linking.openURL(`tel:${route.params.phone}`)}>
                            <FontAwesome5 style={{ fontSize: 36, color: '#4caf50', margin: 5 }} name='phone-alt'></FontAwesome5>
                          </TouchableOpacity>
                        ) : (
                          <></>
                        )}
                      </View>
                    </View>
                  </View>
                </>
              )}
              <View style={{ flexDirection: 'column' }}>
                {status == '1' ? (
                  <View
                    style={{ width: '96%', alignItems: 'flex-end', margin: 5 }}>
                    <View
                      style={{
                        width: 120,
                        height: 40,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderWidth: 2,
                        borderColor: 'red',
                      }}>
                      <Text style={{ color: 'red' }}>進行中</Text>
                    </View>
                  </View>
                ) : (
                  <></>
                )}
                {status == '1' ||
                  status == '2' ||
                  status == '3' ||
                  status == '4' ? (
                  <View
                    style={{ width: '96%', alignItems: 'flex-end', margin: 5 }}>
                    <TouchableOpacity
                      onPress={() => {
                        navigation.push('SearchRemarkScreen', {
                          out_trade_no: route.params.out_trade_no,
                        });
                      }}
                      style={{
                        width: 120,
                        height: 40,
                        justifyContent: 'center',
                        alignItems: 'center',
                        borderWidth: 2,
                        flexDirection: 'row',
                        borderColor: '#834aac',
                      }}>
                      <Text style={{ color: '#834aac' }}>備忘錄</Text>
                      <Image
                        style={{ width: 20, height: 20 }}
                        source={require('../../img/remark.png')}
                      />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <></>
                )}
              </View>
              <View
                style={{
                  justifyContent: 'space-between',
                  marginBottom: 5,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row' }}>
                  <Image
                    source={require('../../img/location.png')}
                    style={{ width: 60, height: 32 }}
                    resizeMode='contain'
                  ></Image>
                  <View style={{ flexDirection: 'row', alignItems: 'center', right: 3, width: '68%' }}>
                    <Text
                      style={{
                        color: '#4259d9',
                        fontSize: 20,
                        fontWeight: 'bold',
                        right: 7
                      }}>
                      地址：
                    </Text>
                    <Text
                      style={{
                        color: '#5d5b5b',
                        fontSize: 18,
                        fontWeight: 'bold',
                        right: 7
                      }}>
                      {route.params.location} - {route.params.address}
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={{
                  justifyContent: 'space-between',
                  marginBottom: 20,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <View style={{ flexDirection: 'row' }}>
                  <Image
                    source={require('../../img/desc.png')}
                    style={{ width: 60, height: 32 }}
                    resizeMode='contain'
                  ></Image>
                  <View style={{ flexDirection: 'row', alignItems: 'center', width: '68%' }}>

                    <View style={{ flexDirection: 'row' }}>
                      <Text style={{
                        flexWrap: 'wrap',
                        wordWrap: 'break-word',
                        textAlignVertical: 'center',
                        fontSize: 20,
                        lineHeight: 28,
                        right: 10,
                        fontWeight: 'bold',
                        color: '#4259d9',
                      }}>
                        內容：
                      </Text>
                      <Text style={{
                        flexWrap: 'wrap',
                        wordWrap: 'break-word',
                        textAlignVertical: 'center',
                        fontSize: 18,
                        lineHeight: 28,
                        right: 10,
                        fontWeight: 'bold',
                        color: '#5d5b5b',
                      }}>
                        {route.params.desc ? route.params.desc : '未有提供'}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <Modal visible={modal} transparent={true}>
                <ImageViewer
                  enableImageZoom={true}
                  onClick={() => {
                    setmodal(false);
                  }}
                  imageUrls={images}
                  index={activeImgIndex} 
                />
              </Modal>
              <View style={{ flexDirection: 'row' }}>
                {images.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setActiveImgIndex(index);
                      setmodal(true);
                    }}>
                    <Image
                      style={{ width: 60, height: 60, margin: 5 }}
                      source={{ uri: item.url }}
                    />
                  </TouchableOpacity>
                ))}
              </View>
              {detail.quote == 1 && status == '0' && (
                <View
                  style={{
                    backgroundColor: '#010101',
                    padding: 10,
                    marginTop: 10,
                    width: sliderWidth,
                  }}>
                  <Text
                    style={{
                      textAlign: 'center',
                      color: '#ffffff',
                      fontWeight: 'bold',
                      fontSize: 18,
                    }}>
                    如用户已選擇你為師傅，柯打會跳至進行中，否則柯打會跳至柯打紀錄。
                  </Text>
                </View>
              )}
                <View
                style={{
                  marginBottom: 20,
                  flexDirection: 'column',
                  marginLeft: 10,
                  marginTop: 30,
         
                }}>
                <Image
                  source={require('../../img/remark2.png')}
                  style={{ width: 88, height: 45 }}
                  resizeMode='contain'
                ></Image>

                <View style={styles.listContainer}>
                  {/* 渲染从request获取的列表数据 */}
                  {listData.map((item, index) => (
                    <View key={index} style={styles.listItem}>
                      <View style={styles.bulletPoint} />
                      <Text style={styles.listItemText}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </ScrollView>
          <TouchableOpacity
            onPress={() => {
              navigation.push('SearchMemorandum', {
                out_trade_no: route.params.out_trade_no,
                status: route.params.status,
              });
            }}
          />
          {route.params.status == '0' ? (
            <View>
              <View style={{ position: 'relative', width: sliderWidth }}>
                {status == '0' && detail.quote == 0 ? (
                  <TouchableOpacity
                  style={{
                    width: '100%',
                    height: 48,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                  onPress={() => ConfirmOrder()}>
                  <Image
                    style={{ width: '100%', height: 44,marginBottom:30 }} 
                    source={require('../../img/lijibaojia.png')}
                    resizeMode='contain'
                  />
                </TouchableOpacity>
                ) : (
                  <></>
                )}
              </View>
            </View>
          ) : (
            <></>
          )}
          {/* 張貼中  */}
          {/* 進行中  */}
          {/* {route.params.status=='1'?( */}
          {status == '1' ? (
            <View style={{ position: 'relative', marginBottom: 5 }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                {/* <View style={{ flexDirection: 'row', marginBottom: 15 }}>
                  <TouchableOpacity
                    style={{
                      alignSelf: 'center',
                      backgroundColor: '#fffffff',
                      width: '48%',
                      height: 40,
                      margin: 5,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderColor: '#03a9f4',
                      borderRadius: 8,
                      borderWidth: 1,
                    }}
                    onPress={() => ConfirmOrder()}
                  >
                    <Text
                      style={{ color: '#03a9f4', fontSize: 20, fontWeight: 'bold' }}>
                      舉報
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      alignSelf: 'center',
                      backgroundColor: '#fffffff',
                      width: '48%',
                      height: 40,
                      margin: 5,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderColor: '#03a9f4',
                      borderRadius: 8,
                      borderWidth: 1,
                    }}
                    onPress={() => ConfirmOrder()}
                  >
                    <Text
                      style={{ color: '#03a9f4', fontSize: 20, fontWeight: 'bold' }}>
                      黑名單
                    </Text>
                  </TouchableOpacity>
                </View> */}
              </View>
              <View style={{ alignItems: 'center', marginBottom: 10 }}>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    width: sliderWidth - 10,
                    height: 60,
                    borderWidth: 1,
                    borderColor: '#b5b5b5',
                    backgroundColor: '#ffffff',
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginLeft: 10,
                    }}>
                    <View>
                      <FontAwesome5 name="user-circle" style={{ fontSize: 42,color:'#010101' }} />
                    </View>
                    <View style={{ flexDirection: 'column', marginLeft: 10 }}>
                      <Text style={{ fontSize: 18 ,color:'#010101'}}>{route.params.name}</Text>
                      <Text style={{ fontSize: 18,color:'#010101' }}>{route.params.phone}</Text>
                    </View>
                  </View>
                  <View style={{ flexDirection: 'row', marginRight: 10 }}>
                  <TouchableOpacity
                      onPress={() => {
                        navigation.navigate('SearchChatScreen', {
                          screen: 'SearchChatScreen',
                          params: {
                            customer_user_id: detail.customer_user_id,
                            master_user_id: detail.master_user_id,
                            room_id: detail.room_id,
                            master_name: detail.receive_user_name,
                            item_name: detail.name,
                            out_trade_no: detail.out_trade_no,
                          },
                        })
                      }}>
                      <AntDesign style={{ fontSize: 36, color: '#ff9800', margin: 5 }} name='message1'></AntDesign>
                    </TouchableOpacity>
                    {route.params.phone_icon == '1' ? (
                          <TouchableOpacity onPress={() => Linking.openURL(`tel:${route.params.phone}`)}>
                            <FontAwesome5 style={{ fontSize: 36, color: '#4caf50', margin: 5 }} name='phone-alt'></FontAwesome5>
                          </TouchableOpacity>
                        ) : (
                          <></>
                        )}
                  </View>
                </View>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                  style={{
                    alignSelf: 'center',
                    backgroundColor: 'red',
                    width: '48%',
                    height: 40,
                    margin: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                  }}
                  onPress={() => GiveUpOrder()}>
                  <Text
                    style={{
                      color: '#ffffff',
                      fontSize: 20,
                      fontWeight: 'bold',
                    }}>
                    放棄柯打
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    alignSelf: 'center',
                    backgroundColor: '#1F0B71',
                    width: '48%',
                    height: 40,
                    margin: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                  }}
                  onPress={() => CompleteOrder()}>
                  <Text
                    style={{
                      color: '#ffffff',
                      fontSize: 20,
                      fontWeight: 'bold',
                    }}>
                    完成柯打
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                  style={{
                    alignSelf: 'center',
                    backgroundColor: '#511549',
                    width: '48%',
                    height: 40,
                    margin: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                  }}
                  onPress={() => {
                    navigation.push('SearchReportScreen', {
                      out_trade_no: route.params.out_trade_no,
                    });
                  }}>
                  <Text
                    style={{
                      color: '#ffffff',
                      fontSize: 20,
                      fontWeight: 'bold',
                    }}>
                    舉報客戶
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={{
                    alignSelf: 'center',
                    backgroundColor: '#275317',
                    width: '48%',
                    height: 40,
                    margin: 5,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 10,
                  }}
                  onPress={() =>
                    Linking.openURL('whatsapp://send?phone=+85261237080')
                  }>
                  <Text
                    style={{
                      color: '#ffffff',
                      fontSize: 20,
                      fontWeight: 'bold',
                    }}>
                    聯絡客服
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <></>
          )}
          {/* 進行中  */}
          {/* 紀錄  */}

          {/* 紀錄  */}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({

  listContainer: {
    padding: 16,
    right: 16,
    top: -15,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 6,
    marginLeft: 8,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4258d9',
    marginTop: 6,
    marginRight: 8,
  },
  listItemText: {
    color: '#4258d9',
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
  },
});

SearchDetailScreen.navigationOptions = ({ route, navigation }) => ({
  title: route.params ? '柯打單號: ' + route.params.out_trade_no : '柯打單號:',
  headerStyle: {
    backgroundColor: '#1F0B71',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: 'bold',
  },
  headerShown: true,
  headerLeft: () => (
    <Ionicons
      style={{ fontSize: 35, color: '#ffffff' }}
      name="chevron-back"
      onPress={() => navigation.pop()}
    />
  ),
});
SearchDetailScreen.navigationOptions = ({ route, navigation }) => ({
  title: route.params ? '柯打單號: ' + route.params.out_trade_no : '柯打單號:',
  headerTitleAlign: 'center',
  headerStyle: {
    backgroundColor: '#1F0B71',
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: 'bold',
  },

  headerShown: true,
  headerLeft: () => (
    <Ionicons
      style={{ fontSize: 35, color: '#ffffff' }}
      name="chevron-back"
      onPress={() => navigation.pop()}
    />
  ),
});

export default SearchDetailScreen;
