import React, { useEffect, useState } from 'react';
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
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';

let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const SLIDER_HEIGHT = Dimensions.get('window').height;
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const LocationScreen = ({ route, navigation }) => {
  const [isLocation, setIsLocation] = useState([]);
  const comfirmjob = () => {
    navigation.push('Register', {
      isLocation: isLocation,
      isservice: route.params.isservice,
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
  const [hkIsland, sethkIsland] = useState(false);
  const chkIsland = () => {
    sethkIsland(!hkIsland);
  };
  const [KowloonWest, setKowloonWest] = useState(false);
  const cKowloonWest = () => {
    setKowloonWest(!KowloonWest);
  };
  const [KowloonEast, setKowloonEast] = useState(false);
  const cKowloonEast = () => {
    setKowloonEast(!KowloonEast);
  };
  const [NewTerritoriesWest, setNewTerritoriesWest] = useState(false);
  const cNewTerritoriesWest = () => {
    setNewTerritoriesWest(!NewTerritoriesWest);
  };
  const [NewTerritoriesEast, setNewTerritoriesEast] = useState(false);
  const cNewTerritoriesEast = () => {
    setNewTerritoriesEast(!NewTerritoriesEast);
  };

  return (
    <View>
      <ScrollView style={{ backgroundColor: '#ffffff', height: SLIDER_HEIGHT }}>
        <View>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: '#ffffff',
              justifyContent: 'space-between',
              padding: 10,
              alignItems: 'center',
              marginTop: 5,
            }}>
            <Text style={{ fontSize: 16, color: '#9e9e9e', }}>香港島</Text>
            <MaterialCommunityIcons
              onPress={() => chkIsland()}
              name={hkIsland ? 'menu-up' : 'menu-down'}
              style={{ fontSize: 30, color: '#9e9e9e' }}>
              {' '}
            </MaterialCommunityIcons>
          </View>
          <View
            style={{
              height: 1,
              width: '96%',
              backgroundColor: '#010101',
              alignSelf: 'center',
              margin: 5,
            }}
          />
          <>
            {hkIsland ? (
              <View style={{ marginLeft: 20 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('中西區');
                    if (isLocation.includes('中西區')) {
                      setIsLocation(isLocation.filter(e => e != '中西區'));
                    } else {
                      setIsLocation([...isLocation, '中西區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>中西區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>中環、</Text>
                        <Text style={{ color: '#9e9e9e', }}>金鐘、</Text>
                        <Text style={{ color: '#9e9e9e', }}>上環、</Text>
                        <Text style={{ color: '#9e9e9e', }}>西環、</Text>
                        <Text style={{ color: '#9e9e9e', }}>堅尼地城、</Text>
                        <Text style={{ color: '#9e9e9e', }}>西營</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('中西區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                    {/* <Feather name='check' style={{
                      fontSize: 30,
                      color: ArrayLocation.length > 0 ? '#2196f3' : '#010101',
                    }}></Feather> */}
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  f
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('東區')) {
                      setIsLocation(isLocation.filter(e => e != '東區'));
                    } else {
                      setIsLocation([...isLocation, '東區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>東區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>北角、</Text>
                        <Text style={{ color: '#9e9e9e', }}>炮台山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>太古、</Text>
                        <Text style={{ color: '#9e9e9e', }}>鰂魚涌、</Text>
                        <Text style={{ color: '#9e9e9e', }}>筲箕灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>柴灣</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('東區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    if (isLocation.includes('南區')) {
                      setIsLocation(isLocation.filter(e => e != '南區'));
                    } else {
                      setIsLocation([...isLocation, '南區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>南區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>香港仔、</Text>
                        <Text style={{ color: '#9e9e9e', }}>鴨脷洲、</Text>
                        <Text style={{ color: '#9e9e9e', }}>薄扶林、</Text>
                        <Text style={{ color: '#9e9e9e', }}>赤柱、</Text>
                        <Text style={{ color: '#9e9e9e', }}>淺水灣</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('南區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('灣仔區')) {
                      setIsLocation(isLocation.filter(e => e != '灣仔區'));
                    } else {
                      setIsLocation([...isLocation, '灣仔區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>灣仔區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>灣仔、</Text>
                        <Text style={{ color: '#9e9e9e', }}>銅鑼灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>跑馬地、</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('灣仔區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
              </View>
            ) : (
              <></>
            )}
          </>

          <View
            style={{
              flexDirection: 'row',
              backgroundColor: '#ffffff',
              justifyContent: 'space-between',
              padding: 10,
              alignItems: 'center',
              marginTop: 5,
            }}>
            <Text style={{ fontSize: 16, color: '#9e9e9e', }}>九龍西</Text>
            <MaterialCommunityIcons
              onPress={() => cKowloonWest()}
              name={KowloonWest ? 'menu-up' : 'menu-down'}
              style={{ fontSize: 30, color: '#9e9e9e', }}>
              {' '}
            </MaterialCommunityIcons>
          </View>
          <View
            style={{
              height: 1,
              width: '96%',
              backgroundColor: '#010101',
              alignSelf: 'center',
              margin: 5,
            }}
          />
          <>
            {KowloonWest ? (
              <View style={{ marginLeft: 20 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('油尖旺區')) {
                      setIsLocation(isLocation.filter(e => e != '油尖旺區'));
                    } else {
                      setIsLocation([...isLocation, '油尖旺區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>油尖旺區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>旺角、</Text>
                        <Text style={{ color: '#9e9e9e', }}>太子、</Text>
                        <Text style={{ color: '#9e9e9e', }}>佐敦、</Text>
                        <Text style={{ color: '#9e9e9e', }}>油麻地、</Text>
                        <Text style={{ color: '#9e9e9e', }}>尖沙咀、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大角咀</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('油尖旺區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('深水埗區')) {
                      setIsLocation(isLocation.filter(e => e != '深水埗區'));
                    } else {
                      setIsLocation([...isLocation, '深水埗區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>深水埗區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>深水埗、</Text>
                        <Text style={{ color: '#9e9e9e', }}>長沙灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>美孚、</Text>
                        <Text style={{ color: '#9e9e9e', }}>荔枝角、</Text>
                        <Text style={{ color: '#9e9e9e', }}>南昌、</Text>
                        <Text style={{ color: '#9e9e9e', }}>石硤尾</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('深水埗區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('九龍城區')) {
                      setIsLocation(isLocation.filter(e => e != '九龍城區'));
                    } else {
                      setIsLocation([...isLocation, '九龍城區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>九龍城區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>九龍城、</Text>
                        <Text style={{ color: '#9e9e9e', }}>九龍塘、</Text>
                        <Text style={{ color: '#9e9e9e', }}>紅磡、</Text>
                        <Text style={{ color: '#9e9e9e', }}>黃埔、</Text>
                        <Text style={{ color: '#9e9e9e', }}>何文田、</Text>
                        <Text style={{ color: '#9e9e9e', }}>土瓜灣</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('九龍城區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
              </View>
            ) : (
              <></>
            )}
          </>

          <View
            style={{
              flexDirection: 'row',
              backgroundColor: '#ffffff',
              justifyContent: 'space-between',
              padding: 10,
              alignItems: 'center',
              marginTop: 5,
            }}>
            <Text style={{ fontSize: 16, color: '#9e9e9e', }}>九龍東</Text>
            <MaterialCommunityIcons
              onPress={() => cKowloonEast()}
              name={KowloonEast ? 'menu-up' : 'menu-down'}
              style={{ fontSize: 30, color: '#9e9e9e', }}>
              {' '}
            </MaterialCommunityIcons>
          </View>
          <View
            style={{
              height: 1,
              width: '96%',
              backgroundColor: '#010101',
              alignSelf: 'center',
              margin: 5,
            }}
          />
          <>
            {KowloonEast ? (
              <View style={{ marginLeft: 20 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('觀塘區')) {
                      setIsLocation(isLocation.filter(e => e != '觀塘區'));
                    } else {
                      setIsLocation([...isLocation, '觀塘區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>觀塘區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>觀塘、</Text>
                        <Text style={{ color: '#9e9e9e', }}>秀茂坪、</Text>
                        <Text style={{ color: '#9e9e9e', }}>九龍灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>牛頭角、</Text>
                        <Text style={{ color: '#9e9e9e', }}>藍田、</Text>
                        <Text style={{ color: '#9e9e9e', }}>油塘</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('觀塘區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('黃大仙區')) {
                      setIsLocation(isLocation.filter(e => e != '黃大仙區'));
                    } else {
                      setIsLocation([...isLocation, '黃大仙區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>黃大仙區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>黃大仙、</Text>
                        <Text style={{ color: '#9e9e9e', }}>樂富、</Text>
                        <Text style={{ color: '#9e9e9e', }}>慈雲山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>鑽石山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>彩虹、</Text>
                        <Text style={{ color: '#9e9e9e', }}>新蒲崗</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('黃大仙區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
              </View>
            ) : (
              <></>
            )}
          </>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: '#ffffff',
              justifyContent: 'space-between',
              padding: 10,
              alignItems: 'center',
              marginTop: 5,
            }}>
            <Text style={{ fontSize: 16, color: '#9e9e9e', }}>新界西</Text>
            <MaterialCommunityIcons
              onPress={() => cNewTerritoriesWest()}
              name={NewTerritoriesWest ? 'menu-up' : 'menu-down'}
              style={{ fontSize: 30, color: '#9e9e9e', }}>
              {' '}
            </MaterialCommunityIcons>
          </View>
          <View
            style={{
              height: 1,
              width: '96%',
              backgroundColor: '#010101',
              alignSelf: 'center',
              margin: 5,
            }}
          />
          <>
            {NewTerritoriesWest ? (
              <View style={{ marginLeft: 20 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('元朗')) {
                      setIsLocation(isLocation.filter(e => e != '元朗'));
                    } else {
                      setIsLocation([...isLocation, '元朗']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>元朗</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>元朗、</Text>
                        <Text style={{ color: '#9e9e9e', }}>洪水橋、</Text>
                        <Text style={{ color: '#9e9e9e', }}>錦田、</Text>
                        <Text style={{ color: '#9e9e9e', }}>八鄉、</Text>
                        <Text style={{ color: '#9e9e9e', }}>落馬洲</Text>
                      </View>
                    </View>
                  </View>
                  <Feather
                    name="check"
                    style={{
                      fontSize: 30,
                      color: isLocation.includes('元朗')
                        ? '#2196f3'
                        : '#010101',
                    }}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('天水圍')) {
                      setIsLocation(isLocation.filter(e => e != '天水圍'));
                    } else {
                      setIsLocation([...isLocation, '天水圍']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>天水圍</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>天水圍、</Text>
                        <Text style={{ color: '#9e9e9e', }}>流浮山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>屏山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>廈村</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('天水圍')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('屯門區')) {
                      setIsLocation(isLocation.filter(e => e != '屯門區'));
                    } else {
                      setIsLocation([...isLocation, '屯門區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>屯門區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>屯門、</Text>
                        <Text style={{ color: '#9e9e9e', }}>藍地、</Text>
                        <Text style={{ color: '#9e9e9e', }}>黃金海岸、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大欖、</Text>
                        <Text style={{ color: '#9e9e9e', }}>小欖</Text>
                      </View>
                    </View>
                  </View>
                  <Feather
                    name="check"
                    style={{
                      fontSize: 30,
                      color: isLocation.includes('屯門區')
                        ? '#2196f3'
                        : '#010101',
                    }}
                  />
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('葵涌')) {
                      setIsLocation(isLocation.filter(e => e != 'v'));
                    } else {
                      setIsLocation([...isLocation, '葵涌']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>葵涌</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>葵芳、</Text>
                        <Text style={{ color: '#9e9e9e', }}>葵涌、</Text>
                        <Text style={{ color: '#9e9e9e', }}>葵興、</Text>
                        <Text style={{ color: '#9e9e9e', }}>荔景</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('葵涌')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('青衣')) {
                      setIsLocation(isLocation.filter(e => e != '青衣'));
                    } else {
                      setIsLocation([...isLocation, '青衣']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>青衣</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>青衣</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('青衣')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('荃灣區')) {
                      setIsLocation(isLocation.filter(e => e != '荃灣區'));
                    } else {
                      setIsLocation([...isLocation, '荃灣區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>荃灣區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>荃灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大窩口、</Text>
                        <Text style={{ color: '#9e9e9e', }}>深井、</Text>
                        <Text style={{ color: '#9e9e9e', }}>馬灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>汀九</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('荃灣區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />

                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('離島區')) {
                      setIsLocation(isLocation.filter(e => e != '離島區'));
                    } else {
                      setIsLocation([...isLocation, '離島區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>離島區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>東涌、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大嶼山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>愉景灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>機場、</Text>
                        <Text style={{ color: '#9e9e9e', }}>離島</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('離島區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            ) : (
              <></>
            )}
          </>
          <View
            style={{
              flexDirection: 'row',
              backgroundColor: '#ffffff',
              justifyContent: 'space-between',
              padding: 10,
              alignItems: 'center',
              marginTop: 5,
            }}>
            <Text style={{ fontSize: 16, color: '#9e9e9e', }}>新界東</Text>
            <MaterialCommunityIcons
              onPress={() => cNewTerritoriesEast()}
              name={NewTerritoriesEast ? 'menu-up' : 'menu-down'}
              style={{ fontSize: 30, color: '#9e9e9e', }}>
              {' '}
            </MaterialCommunityIcons>
          </View>
          <View
            style={{
              height: 1,
              width: '96%',
              backgroundColor: '#010101',
              alignSelf: 'center',
              margin: 5,
            }}
          />
          <>
            {NewTerritoriesEast ? (
              <View style={{ marginLeft: 20 }}>
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('北區')) {
                      setIsLocation(isLocation.filter(e => e != '北區'));
                    } else {
                      setIsLocation([...isLocation, '北區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>北區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>上水、</Text>
                        <Text style={{ color: '#9e9e9e', }}>粉嶺、</Text>
                        <Text style={{ color: '#9e9e9e', }}>沙頭角、</Text>
                        <Text style={{ color: '#9e9e9e', }}>古洞、</Text>
                        <Text style={{ color: '#9e9e9e', }}>軍地</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('北區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('大埔區')) {
                      setIsLocation(isLocation.filter(e => e != '大埔區'));
                    } else {
                      setIsLocation([...isLocation, '大埔區']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>大埔區</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>大埔、</Text>
                        <Text style={{ color: '#9e9e9e', }}>太和、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大尾篤</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('大埔區')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('沙田')) {
                      setIsLocation(isLocation.filter(e => e != '沙田'));
                    } else {
                      setIsLocation([...isLocation, '沙田']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>沙田</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>沙田、</Text>
                        <Text style={{ color: '#9e9e9e', }}>火炭、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大學、</Text>
                        <Text style={{ color: '#9e9e9e', }}>沙田圍、</Text>
                        <Text style={{ color: '#9e9e9e', }}>石門</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('沙田')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('馬鞍山')) {
                      setIsLocation(isLocation.filter(e => e != '馬鞍山'));
                    } else {
                      setIsLocation([...isLocation, '馬鞍山']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>馬鞍山</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>馬鞍山、</Text>
                        <Text style={{ color: '#9e9e9e', }}>烏溪沙、</Text>
                        <Text style={{ color: '#9e9e9e', }}>恆安、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大水坑</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('馬鞍山')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('大圍')) {
                      setIsLocation(isLocation.filter(e => e != '大圍'));
                    } else {
                      setIsLocation([...isLocation, '大圍']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>大圍</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>大圍、</Text>
                        <Text style={{ color: '#9e9e9e', }}>車公廟</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('大圍')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('西貢')) {
                      setIsLocation(isLocation.filter(e => e != '西貢'));
                    } else {
                      setIsLocation([...isLocation, '西貢']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>西貢</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>西貢、</Text>
                        <Text style={{ color: '#9e9e9e', }}>清水灣、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大網仔、</Text>
                        <Text style={{ color: '#9e9e9e', }}>科大、</Text>
                        <Text style={{ color: '#9e9e9e', }}>大坳門</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('西貢')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                  }}
                />
                <TouchableOpacity
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: sliderWidth - 40,
                    justifyContent: 'space-between',
                    marginBottom: 10,
                    marginTop: 10,
                  }}
                  onPress={() => {
                    // PushLocation('東區')
                    if (isLocation.includes('將軍澳')) {
                      setIsLocation(isLocation.filter(e => e != '將軍澳'));
                    } else {
                      setIsLocation([...isLocation, '將軍澳']);
                    }
                  }}>
                  <View>
                    <View
                      style={{
                        flexDirection: 'row',
                        backgroundColor: '#ffffff',
                        marginBottom: 5,
                        marginTop: 5,
                      }}>
                      <View>
                        <Text style={{ fontSize: 18, color: '#9e9e9e', }}>將軍澳</Text>
                      </View>
                    </View>
                    <View style={{ backgroundColor: '#ffffff' }}>
                      <View style={{ flexDirection: 'row' }}>
                        <Text style={{ color: '#9e9e9e', }}>將軍澳、</Text>
                        <Text style={{ color: '#9e9e9e', }}>寶琳、</Text>
                        <Text style={{ color: '#9e9e9e', }}>調景嶺、</Text>
                        <Text style={{ color: '#9e9e9e', }}>坑口、</Text>
                        <Text style={{ color: '#9e9e9e', }}>日出康城</Text>
                      </View>
                    </View>
                  </View>
                  <View>
                    <Feather
                      name="check"
                      style={{
                        fontSize: 30,
                        color: isLocation.includes('將軍澳')
                          ? '#2196f3'
                          : '#010101',
                      }}
                    />
                  </View>
                </TouchableOpacity>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#010101',
                    width: '96%',
                    marginTop: 15,
                    marginBottom: 10,
                  }}
                />
              </View>
            ) : (
              <></>
            )}
          </>
        </View>
        {/* <View style={{height: 180}} /> */}
        {/* <View
          style={{
            marginTop: SLIDER_HEIGHT - 150,
            width: sliderWidth,
          }}>
          <TouchableOpacity
            onPress={() => {
              comfirmjob();
            }}
            style={{
              width: sliderWidth - 40,
              height: 40,
              borderRadius: 10,
              alignSelf: 'center',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#09205d',
            }}>
            <Text style={{ color: '#ffffff', fontSize: 22 }}> 確定</Text>
          </TouchableOpacity>

        </View> */}

        <View
              style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                marginBottom: 80,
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
export default LocationScreen;
