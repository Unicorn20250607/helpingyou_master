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
  KeyboardAvoidingView,
  ActivityIndicator,
  ScrollView,
  TextInput,

} from 'react-native';
import axios from '../../component/AxiosNet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';

//import * as i18n from '../../i18n/i18n';
// import Icon from 'react-native-vector-icons/MaterialIcons';
import EIcon from 'react-native-vector-icons/EvilIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import Icon from 'react-native-vector-icons/Ionicons';
import { uri } from '@env';

import { sliderWidth } from '../../utils/style';
const SLIDER_WIDTH = Dimensions.get('window').width;
const SLIDER_HEIGHT = Dimensions.get('window').height;
const UserServiceScreen = ({ navigation }) => {

  const [cate, setCate] = useState();
  const [cateLoding, setCateLoding] = useState('false');
  const [goods, setGoods] = useState();
  const [cartItemQTY, setCartItemQTY] = useState([]);
  const [check, setIsCheck] = useState([]);

  const [isservice, setIsService] = useState([]);
  const isFocused = useIsFocused();
  async function fetchMyAPI() {

    const cate = await axios.get('cate/getAllCate').catch(error => {
    });
    if (cate) {
      var temp = [];
      setCate(cate.data.data);
      for (var i = 0; i < cate.data.data.length; i++) {
        temp.push([0]);
      }
      console.log(cate.data.data.length)
      setCartItemQTY(temp);
    }
    const goods = await axios.get('goods/getAllGoods').catch(error => {
    });
    if (goods) {
      setGoods(goods.data.data);
    }
  }

  const confirm = async () => {
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const ChangeService = await axios.post('Apps/ChangeService', {
      uid: receive_user_id,
      skill: JSON.stringify(isservice),
    })

    Alert.alert('提示', ChangeService.data.message, [
      { text: 'OK' },
    ]);

  };

  useEffect(() => {
    setCateLoding(true);
    try {
      fetchMyAPI().then(() => setCateLoding(false));
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);
  return (
    <>
      {cateLoding ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{ marginTop: '40%' }}
          />
        </View>
      ) : (
        <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
          <ScrollView style={{ backgroundColor: '#ffffff' }}>
            {cate.map((item, index) => (
              <View>
                <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10, justifyContent: 'space-between' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image
                      source={{ uri: item.cateImage }}
                      style={{ width: 58, height: 58 }}></Image>
                    <Text style={{ fontSize: 16, marginLeft: 10, color: '#010101' }}>{item.name}</Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                      <Text style={{ fontSize: 16, color: '#010101' }}>已選{cartItemQTY[index]}個</Text>
                      <TouchableOpacity onPress={() => {
                        if (check.includes(item.cateId)) {
                          setIsCheck(check.filter(e => e != item.cateId));
                        } else {
                          setIsCheck([...check, item.cateId]);
                        }
                      }}
                      >
                        {/* <Icon style={{ fontSize: 20 }} name={ (check.indexOf(item.cateId) !== '-1')? 'caret-down' : 'caret-up'} ></Icon> */}

                        <Icon style={{ fontSize: 20, color: '#010101' }} name={check.includes(item.cateId) ? 'caret-up' : 'caret-down'} ></Icon>

                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                {goods.map(item2 => (
                  <View>
                    <>
                      {check.includes(item.cateId) ? (
                        <>
                          {(item.cateId == item2.cateId) ? (
                            <View>
                              <View style={{ height: 1, width: SLIDER_WIDTH + 30, marginLeft: 10, backgroundColor: '#010101' }}></View>
                              <TouchableOpacity
                                onPress={() => {
                                  if (isservice.includes(item2.name)) {
                                    setIsService(isservice.filter(e => e != item2.name));
                                    setCartItemQTY({
                                      ...cartItemQTY,
                                      [index]: parseInt(cartItemQTY[index]) - 1,
                                    })
                                  } else {
                                    setIsService([...isservice, item2.name]);
                                    setCartItemQTY({
                                      ...cartItemQTY,
                                      [index]: parseInt(cartItemQTY[index]) + 1,
                                    })
                                  }
                                }}
                                style={{ flexDirection: 'row', alignItems: 'center', margin: 10, justifyContent: 'space-between' }}>
                                <View style={{ flexDirection: 'column' }}>
                                  <Text style={{ fontSize: 16, color: '#010101' }}>
                                    {item2.name}
                                  </Text>
                                  {item2.skill.length > 0 ? (
                                    <Text style={{ fontSize: 16, color: '#010101' }}>
                                      {item2.skill}
                                    </Text>
                                  ) : (
                                    <></>
                                  )}
                                  {/* <Text style={{ fontSize: 16 }}>
                                        {item2.skill}
                                      </Text> */}
                                </View>
                                <View>
                                  <Icon style={{ fontSize: 24, fontWeight: 'bold', color: isservice.includes(item2.name) ? '#2196f3' : '#010101', }} name='checkmark-sharp'  ></Icon>
                                </View>
                              </TouchableOpacity>
                            </View>
                          ) : (<></>)}
                        </>
                      ) : (<></>)}
                    </>
                  </View>
                ))}

                <View style={{ height: 1, width: SLIDER_WIDTH + 30, marginLeft: 10, backgroundColor: '#010101' }}></View>
              </View >
            ))}
            <View style={{
              flex: 1,
              justifyContent: 'flex-end',
              alignItems: 'center',
              marginTop:20,
              marginBottom: 20
            }}>
              {/* <TouchableOpacity onPress={() => confirm()} style={{ backgroundColor: '#1F0B71', width: sliderWidth - 40, height: 40, justifyContent: 'center', alignItems: 'center', marginTop: 10, marginBottom: 10, borderRadius: 10 }}><Text style={{ fontSize: 22, color: '#ffffff' }}>確定</Text></TouchableOpacity> */}
              <TouchableOpacity onPress={() => confirm()} style={{ width: 200, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1F0B71' }}>
                <Text style={{ fontSize: 18, color: '#ffffff', fontWeight: 'bold' }}>提交變更申請</Text>
              </TouchableOpacity>
            </View>

          </ScrollView >

        </View >
      )}
    </>
  );
};
export default UserServiceScreen;
