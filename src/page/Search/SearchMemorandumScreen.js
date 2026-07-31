import React, {useEffect, useState} from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  BackHandler,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {Icon} from 'react-native-elements';
import {fonts} from 'react-native-elements/dist/config';
import {color} from 'react-native-elements/dist/helpers';
import {TabView, SceneMap} from 'react-native-tab-view';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useIsFocused} from '@react-navigation/native';
import axios from '../../component/AxiosNet'; //axios

// const [list, setList] = useState('');
const SearchMemorandumScreen = ({route, navigation}) => {
  const [Progress, setProgress] = useState(false);
  const [remark, setRemark] = useState(false);
  const [isLoading, seIsLoading] = useState(true);
  const isFocused = useIsFocused();
  const cProgress = () => {
    setProgress(!Progress);
  };
  const savetext = async () => {
    const order = await axios.post('Apps/remark', {
      out_trade_no: route.params.out_trade_no,
      remark: remark,
    });
    if(order){
      alert('成功');
    }
  
  };
  async function fetchMyAPI() {
    const order = await axios.get('Apps/remark', {
      params: {
        cateId: route.params.cateId,
      },
    });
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
    <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20}

  >
    <View>
      <View
        style={{flexDirection: 'row', justifyContent: 'center', marginTop: 15}}>
        {Progress ? (
          <View>
            <TouchableOpacity onPress={() => cProgress()}>
              <View
                style={{
                  backgroundColor: !Progress ? '#2196f3' : '#ffffff',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: 140,
                  height: 38,
                }}>
                <Text style={{color: !Progress ? '#ffffff' : '#2196f3'}}>
                  進度
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View
            style={{
              backgroundColor: Progress ? '#ffffff' : '#2196f3',
              justifyContent: 'center',
              alignItems: 'center',
              width: 140,
              height: 38,
            }}>
            <Text style={{color: Progress ? '#2196f3' : '#ffffff'}}>進度</Text>
          </View>
        )}
        {Progress ? (
          <View>
            <View
              style={{
                backgroundColor: !Progress ? '#ffffff' : '#2196f3',
                justifyContent: 'center',
                alignItems: 'center',
                width: 140,
                height: 38,
              }}>
              <Text style={{color: !Progress ? '#2196f3' : '#ffffff'}}>
                備忘
              </Text>
            </View>
          </View>
        ) : (
          <TouchableOpacity onPress={() => cProgress()}>
            <View
              style={{
                backgroundColor: Progress ? '#2196f3' : '#ffffff',
                justifyContent: 'center',
                alignItems: 'center',
                width: 140,
                height: 38,
              }}>
              <Text style={{color: Progress ? '#ffffff' : '#2196f3'}}>
                備忘
              </Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
      <View>
        {!Progress ? (
          <View style={{flexDirection: 'row'}}>
            <View
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                alignItems: 'center',
                width: '20%',
                marginTop: 20,
              }}>
              <View
                style={{
                  backgroundColor:
                    route.params.status >= '0' ? '#2196f3' : '#888888',
                  width: 33,
                  height: 33,
                  borderRadius: 33,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text style={{color: '#ffffff'}}>1</Text>
              </View>
              <View
                style={{
                  width: 5,
                  height: 100,
                  backgroundColor:
                    route.params.status >= '1' ? '#2196f3' : '#888888',
                }}></View>
              <View
                style={{
                  backgroundColor:
                    route.params.status >= '1' ? '#2196f3' : '#888888',
                  width: 33,
                  height: 33,
                  borderRadius: 33,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text style={{color: '#ffffff'}}>2</Text>
              </View>
              <View
                style={{
                  width: 5,
                  height: 100,
                  backgroundColor:
                    route.params.status >= '2' ? '#2196f3' : '#888888',
                }}></View>
              <View
                style={{
                  backgroundColor:
                    route.params.status >= '2' ? '#2196f3' : '#888888',
                  width: 33,
                  height: 33,
                  borderRadius: 33,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text style={{color: '#ffffff'}}>3</Text>
              </View>
              <View
                style={{
                  width: 5,
                  height: 100,
                  backgroundColor:
                    route.params.status >= '2' ? '#2196f3' : '#888888',
                }}></View>
              <View
                style={{
                  backgroundColor:
                    route.params.status >= '2' ? '#2196f3' : '#888888',
                  width: 33,
                  height: 33,
                  borderRadius: 33,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text style={{color: '#ffffff'}}>4</Text>
              </View>
            </View>
            <View style={{width: '78%'}}>
              <View style={{height: 156}}>
                <Text style={{fontSize: 20, marginTop: 22}}>配對中</Text>
                <Text style={{marginTop: 15, fontSize: 15}}>
                  有師傅接單後，你將會收到通知。
                </Text>
                <Text style={{marginTop: 4, fontSize: 15}}>
                  如有需要，請預約師傅上門檢查及進行報價。
                </Text>
              </View>
              <View style={{height: 134}}>
                <Text style={{fontSize: 20}}>進行中</Text>
                <Text style={{marginTop: 15, fontSize: 15}}>
                  請選擇合適你的師傅
                </Text>
                <Text style={{marginTop: 4, fontSize: 15}}>
                  預約師傅上門進行工作
                </Text>
              </View>
              <View style={{height: 132}}>
                <Text style={{fontSize: 20}}>完工</Text>
                <Text style={{marginTop: 15, fontSize: 15}}>
                  工程完結前，請確保師傅已完成所有工作。
                </Text>
                <Text style={{marginTop: 4, fontSize: 15}}>
                  如有需要，請向師傅了解有關工程的保養細節。
                </Text>
              </View>
              <View style={{height: 100}}>
                <Text style={{fontSize: 20}}>評分</Text>
                <Text style={{marginTop: 15, fontSize: 15}}>
                  完結工程後，你可以為服務你的師傅作出評分。
                </Text>
                <Text style={{marginTop: 4, fontSize: 15}}>
                  我們樂意聆聽你的寶貴意見。
                </Text>
              </View>
            </View>
          </View>
        ) : (
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: 40,
            }}>
            <Text> 工程備忘錄</Text>
            <Text style={{marginTop: 10, color: '#888888'}}>
              (不公開，只供閣下查看！)
            </Text>
            <TextInput
              onChangeText={text => setRemark(text)}
              placeholder={'輸入備忘'}
              placeholderTextColor={'#010101'}
              style={{
                backgroundColor: '#ffffff',
                width: '96%',
                height: 300,
                alignSelf: 'center',

                // textAlign: 'center',
              }}
              placeholderTextStyle={{
                alignSelf: 'center',
                textAlign: 'center',
              }}></TextInput>

            <TouchableOpacity
              onPress={() => savetext()}
              style={{
                width: 200,
                height: 40,
                backgroundColor: 'orange',
                alignItems: 'center',
                justifyContent: 'center',
                marginTop: 150,
              }}>
              <View>
                <Text style={{color: '#ffffff'}}>儲存</Text>
              </View>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
    </KeyboardAvoidingView>
  );
};

export default SearchMemorandumScreen;
