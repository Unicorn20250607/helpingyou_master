import React, {useEffect, useState} from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  BackHandler,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {fonts} from 'react-native-elements/dist/config';
import {color} from 'react-native-elements/dist/helpers';
import {TabView, SceneMap} from 'react-native-tab-view';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {Linking} from 'react-native';
// const [list, setList] = useState('');
const IS_IOS = Platform.OS === 'ios';
const SLIDER_WIDTH = Dimensions.get('window').width;
const SearchDetailScreen = ({route, navigation}) => {
  return (
    <View>
      <ScrollView>
        <View
          style={{
            backgroundColor: '#ff9800',
            height: 30,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              color: '#ffffff',
              margin: 6,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
            2024-02-16 13:11:11{' '}
          </Text>
          <Text
            style={{
              color: '#ffffff',
              margin: 6,
              fontSize: 16,
              fontWeight: 'bold',
            }}>
            單號: 782311{' '}
          </Text>
        </View>
        <View style={{backgroundColor: '#ffffff', height: 360, padding: 10}}>
          <Text
            style={{
              color: '#4259d9',
              fontSize: 24,
              fontWeight: 'bold',
              marginTop: 8,
            }}>
            聯絡資料：
          </Text>
          <Text style={{color: '#9e9e9e', marginTop: 8}}>XXXX</Text>
          <Text
            style={{
              color: '#4259d9',
              fontSize: 24,
              fontWeight: 'bold',
              marginTop: 8,
            }}>
            地址
          </Text>
          <Text style={{color: '#9e9e9e', marginTop: 8}}>XXXX</Text>
          <Text
            style={{
              color: '#4259d9',
              fontSize: 24,
              fontWeight: 'bold',
              marginTop: 8,
            }}>
            內容
          </Text>
          <Text style={{color: '#9e9e9e', marginTop: 8}}>XXXX</Text>
        </View>
        <View
          style={{
            marginTop: 8,
            backgroundColor: '#ffffff',
            height: 45,
            // justifyContent: 'center',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View style={{alignItems: 'center', flexDirection: 'row'}}>
            <MaterialCommunityIcons
              style={{marginLeft: 8, color: '#ff9800'}}
              size={24}
              name="clipboard-text-play-outline"></MaterialCommunityIcons>
            <Text style={{fontSize: 18, marginLeft: 10}}>進度及備忘</Text>
          </View>
          <View style={{alignItems: 'center', flexDirection: 'row'}}>
            <Text style={{fontSize: 18}}>查看</Text>
            <MaterialCommunityIcons
              style={{marginRight: 8}}
              size={40}
              name="chevron-right"></MaterialCommunityIcons>
          </View>
        </View>

        <View style={{height: 400, backgroundColor: '#ffffff', marginTop: 5}}>
          <View style={{flexDirection: 'row', marginTop: 10}}>
            <View
              style={{
                width: '20%',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  height: 20,
                  width: 60,
                  backgroundColor: '#ff9800',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 8,
                  marginBottom: 10,
                }}>
                <Text style={{color: '#ffffff'}}>實名認證</Text>
              </View>
              <Image
                style={{width: 40, height: 40, marginBottom: 10}}
                source={require('../../img/master.png')}></Image>
              <Text>查看資料</Text>
            </View>
            <View
              style={{
                width: '45%',
                marginTop: 12,
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}>
              <Text style={{color: '#010101', margin: 4, fontSize: 16}}>
                信賴XXXX
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <FontAwesome5
                  style={{marginLeft: 8, color: '#010101', margin: 4}}
                  size={14}
                  name="phone"></FontAwesome5>
                <Text>67884321</Text>
              </View>
              <View
                style={{flexDirection: 'row', margin: 4, alignItems: 'center'}}>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <Text>(15個評分)</Text>
              </View>
              {/* <Text style={{color: '#010101'}}>電話:</Text> */}
              <View>
                <Text></Text>
              </View>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                marginLeft: 20,
              }}>
              <AntDesign
                name="message1"
                size={38}
                style={{color: '#ffd600'}}></AntDesign>
              <Text style={{marginTop: 8}}>訊息</Text>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                marginLeft: 15,
              }}>
              <TouchableOpacity
                onPress={() => Linking.openURL(`tel:${6788322}`)}>
                <Feather
                  name="phone"
                  size={38}
                  style={{color: '#ffd600'}}></Feather>
                <Text style={{marginTop: 8}}>致電</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View
            style={{
              height: 2,
              width: SLIDER_WIDTH - 20,
              backgroundColor: '#9e9e9e',
              alignSelf: 'center',
              marginTop: 10,
            }}></View>

          <View style={{flexDirection: 'row', marginTop: 10}}>
            <View
              style={{
                width: '20%',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  height: 20,
                  width: 60,
                  backgroundColor: '#ff9800',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 8,
                  marginBottom: 10,
                }}>
                <Text style={{color: '#ffffff'}}>實名認證</Text>
              </View>
              <Image
                style={{width: 40, height: 40, marginBottom: 10}}
                source={require('../../img/master.png')}></Image>
              <Text>查看資料</Text>
            </View>
            <View
              style={{
                width: '45%',
                marginTop: 12,
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}>
              <Text style={{color: '#010101', margin: 4, fontSize: 16}}>
                信賴XXXX
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <FontAwesome5
                  style={{marginLeft: 8, color: '#010101', margin: 4}}
                  size={14}
                  name="phone"></FontAwesome5>
                <Text>67884321</Text>
              </View>
              <View
                style={{flexDirection: 'row', margin: 4, alignItems: 'center'}}>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <Text>(15個評分)</Text>
              </View>
              {/* <Text style={{color: '#010101'}}>電話:</Text> */}
              <View>
                <Text></Text>
              </View>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                marginLeft: 20,
              }}>
              <AntDesign
                name="message1"
                size={38}
                style={{color: '#ffd600'}}></AntDesign>
              <Text style={{marginTop: 8}}>訊息</Text>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                marginLeft: 15,
              }}>
              <Feather
                name="phone"
                size={38}
                style={{color: '#ffd600'}}></Feather>
              <Text style={{marginTop: 8}}>致電</Text>
            </View>
          </View>
          <View
            style={{
              height: 2,
              width: SLIDER_WIDTH - 20,
              backgroundColor: '#9e9e9e',
              alignSelf: 'center',
              marginTop: 10,
            }}></View>
          <View style={{flexDirection: 'row', marginTop: 10}}>
            <View
              style={{
                width: '20%',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  height: 20,
                  width: 60,
                  backgroundColor: '#ff9800',
                  justifyContent: 'center',
                  alignItems: 'center',
                  borderRadius: 8,
                  marginBottom: 10,
                }}>
                <Text style={{color: '#ffffff'}}>實名認證</Text>
              </View>
              <Image
                style={{width: 40, height: 40, marginBottom: 10}}
                source={require('../../img/master.png')}></Image>
              <Text>查看資料</Text>
            </View>
            <View
              style={{
                width: '45%',
                marginTop: 12,
                alignItems: 'flex-start',
                justifyContent: 'center',
              }}>
              <Text style={{color: '#010101', margin: 4, fontSize: 16}}>
                信賴XXXX
              </Text>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <FontAwesome5
                  style={{marginLeft: 8, color: '#010101', margin: 4}}
                  size={14}
                  name="phone"></FontAwesome5>
                <Text>67884321</Text>
              </View>
              <View
                style={{flexDirection: 'row', margin: 4, alignItems: 'center'}}>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <MaterialCommunityIcons
                  name="star"
                  size={20}
                  style={{color: '#ffd600'}}></MaterialCommunityIcons>
                <Text>(15個評分)</Text>
              </View>
              {/* <Text style={{color: '#010101'}}>電話:</Text> */}
              <View>
                <Text></Text>
              </View>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                marginLeft: 20,
              }}>
              <AntDesign
                name="message1"
                size={38}
                style={{color: '#ffd600'}}></AntDesign>
              <Text style={{marginTop: 8}}>訊息</Text>
            </View>

            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                marginLeft: 20,
              }}>
              <Feather
                name="phone"
                size={38}
                style={{color: '#ffd600'}}></Feather>
              <Text style={{marginTop: 8}}>致電</Text>
            </View>
          </View>
          <View
            style={{
              height: 2,
              width: SLIDER_WIDTH - 20,
              backgroundColor: '#9e9e9e',
              alignSelf: 'center',
              marginTop: 10,
            }}></View>
        </View>
      </ScrollView>
    </View>
  );
};

export default SearchDetailScreen;
