import React, { useEffect, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import {
  Dimensions,
  View,
  Text,
  Keyboard,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Alert,
  TextInput,
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import axios from '../../component/AxiosNet';
import {
  launchImageLibrary as _launchImageLibrary,
  launchCamera as _launchCamera,
} from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

import JPush from 'jpush-react-native';
import { sliderWidth } from '../../utils/style';
let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const ServiceScreen = ({ route, navigation }) => {
  const [cartItemQTY, setCartItemQTY] = useState([]);
  const [check, setIsCheck] = useState([]);
  const [isservice, setIsService] = useState([]);
  const comfirmjob = () => {
    navigation.push('Register', {
      isservice: isservice,
      isLocation: route.params.isLocation,
      certificate1: route.params.certificate1,
      certificate2: route.params.certificate2,
      certificate3: route.params.certificate3,
      type: route.params.type,
      name: route.params.name,
      phone: route.params.phone,
      email: route.params.email,
      password: route.params.password,
      comfirmpassword: route.params.comfirmpassword,
      reason: route.params.reason,
      workidnumber1: route.params.workidnumber1,
      workidnumber2: route.params.workidnumber2,
      workidnumber3: route.params.workidnumber3,
      selectedImage1: route.params.selectedImage1,
      selectedImage2: route.params.selectedImage2,
      selectedImage3: route.params.selectedImage3,
      uploadImage1: route.params.uploadImage1,
      uploadImage2: route.params.uploadImage2,
      uploadImage3: route.params.uploadImage3,
    });
  };

  const [cate, setCate] = useState();
  const [cateLoding, setCateLoding] = useState('false');
  const [goods, setGoods] = useState();
  const isFocused = useIsFocused();
  async function fetchMyAPI() {
    const cate = await axios.get('cate/getAllCate').catch(error => { });
    if (cate) {
      var temp = [];
      setCate(cate.data.data);
      for (var i = 0; i < cate.data.data.length; i++) {
        temp.push([0]);
      }
      console.log(cate.data.data.length);
      setCartItemQTY(temp);
    }
    const goods = await axios.get('goods/getAllGoods').catch(error => { });
    if (goods) {
      setGoods(goods.data.data);
    }
  }

  // console.log(cartList.data.data);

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
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    margin: 10,
                    justifyContent: 'space-between',
                  }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Image
                      source={{ uri: item.cateImage }}
                      style={{ width: 58, height: 58 }}
                    />
                    <Text style={{ fontSize: 16, marginLeft: 10, color: '#9e9e9e', }}>
                      {item.name}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row' }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text style={{ fontSize: 16, color: '#9e9e9e', }}>
                        已選{cartItemQTY[index]}個
                      </Text>
                      <TouchableOpacity

                        onPress={() => {
                          if (check.includes(item.cateId)) {
                            setIsCheck(check.filter(e => e != item.cateId));
                          } else {
                            setIsCheck([...check, item.cateId]);
                          }
                        }}>
                        {/* <Icon style={{ fontSize: 20 }} name={ (check.indexOf(item.cateId) !== '-1')? 'caret-down' : 'caret-up'} ></Icon> */}

                        <Icon
                          style={{ fontSize: 20, color: '#9e9e9e', marginLeft: 8 }}
                          name={
                            check.includes(item.cateId)
                              ? 'caret-up'
                              : 'caret-down'
                          }
                        />
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
                {goods.map(item2 => (
                  <View>
                    <>
                      {check.includes(item.cateId) ? (
                        <>
                          {item.cateId == item2.cateId ? (
                            <View>
                              <View
                                style={{
                                  height: 1,
                                  width: SLIDER_WIDTH + 30,
                                  marginLeft: 10,
                                  backgroundColor: '#010101',
                                }}
                              />
                              <TouchableOpacity
                                onPress={() => {
                                  if (isservice.includes(item2.name)) {
                                    setIsService(
                                      isservice.filter(e => e != item2.name),
                                    );
                                    setCartItemQTY({
                                      ...cartItemQTY,
                                      [index]:
                                        parseInt(cartItemQTY[index]) - 1,
                                    });
                                  } else {
                                    setIsService([...isservice, item2.name]);
                                    setCartItemQTY({
                                      ...cartItemQTY,
                                      [index]:
                                        parseInt(cartItemQTY[index]) + 1,
                                    });
                                  }
                                }}
                                style={{
                                  flexDirection: 'row',
                                  alignItems: 'center',
                                  margin: 10,
                                  justifyContent: 'space-between',
                                }}>
                                <View style={{ flexDirection: 'column' }}>
                                  <Text style={{ fontSize: 16, color: '#9e9e9e', }}>
                                    {item2.name}
                                  </Text>
                                  {item2.skill.length > 0 ? (
                                    <Text style={{ fontSize: 16, color: '#9e9e9e', }}>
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
                                  <Icon
                                    style={{
                                      fontSize: 24,
                                      fontWeight: 'bold',
                                      color: isservice.includes(item2.name)
                                        ? '#2196f3'
                                        : '#010101',
                                    }}
                                    name="checkmark-sharp"
                                  />
                                </View>
                              </TouchableOpacity>
                            </View>
                          ) : (
                            <></>
                          )}
                        </>
                      ) : (
                        <></>
                      )}
                    </>
                  </View>
                ))}

                <View
                  style={{
                    height: 1,
                    width: SLIDER_WIDTH + 30,
                    marginLeft: 10,
                    backgroundColor: '#010101',
                  }}
                />
              </View>
            ))}
            <View
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                marginBottom: 30,
              }}>
              <TouchableOpacity
                onPress={() => comfirmjob()}
                style={{
                  backgroundColor: '#1F0B71',
                  width: sliderWidth - 40,
                  height: 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 10,
                  marginBottom: 10,
                  borderRadius: 10,
                }}>
                <Text style={{ fontSize: 22, color: '#ffffff' }}>確定</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>

        </View>
      )}
    </>
  );
}
const styles = StyleSheet.create({
  phoneInput: {
    width: SLIDER_WIDTH,
    textAlign: 'center',
    height: 40,
    fontSize: 16,
    backgroundColor: '#eaeaea',
    color: '#9e9e9e',
    borderRadius: 5,
    marginTop: 20,
    // 可选：添加边框（输入错误时可动态改颜色）
    borderWidth: 1,
    borderColor: '#eaeaea',
  },
});
export default ServiceScreen;
