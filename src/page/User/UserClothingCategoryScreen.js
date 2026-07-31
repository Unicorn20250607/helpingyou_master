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
  ActivityIndicator,
  ScrollView,
  TextInput,

} from 'react-native';
import axios from '../../component/AxiosNet';

import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';
import { useIsFocused } from '@react-navigation/native';
import { sliderWidth } from '../../utils/style';
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const UserClothingCategoryScreen = ({ route, navigation }) => {

  const [self, setSelf] = useState();
  const [dataLoding, setDataLoding] = useState();
  const [selfcomfirm, setSelfcomfirm] = useState();
  const [data, setData] = useState();
  const isFocused = useIsFocused();

  const [certificate, setcertificate] = useState(route.params.certificate);

  const [certificate1, setcertificate1] = useState(route.params ? route.params.certificate1 : '');
  const [certificate2, setcertificate2] = useState(route.params ? route.params.certificate2 : '');
  const [certificate3, setcertificate3] = useState(route.params ? route.params.certificate3 : '');

  async function fetchMyAPI() {
    const skill = await axios.get('Apps/Skill').catch(error => {
    });

    if (skill) {
      setData(skill.data.data);
    }
  }

  useEffect(() => {
    setDataLoding(true);
    try {
      fetchMyAPI().then(() => setDataLoding(false));
    } catch (e) {
      console.log(e);
    }
  }, [isFocused]);

  return (
    <>
      {dataLoding ? (
        <View>
          <ActivityIndicator
            color="#009b88"
            size="large"
            style={{ marginTop: '40%' }}
          />
        </View>
      ) : (
        <View style={{ backgroundColor: '#ffffff' }}>
          <View style={{ width: sliderWidth, height: 30, backgroundColor: '#efefef', justifyContent: 'center' }}>
            <Text style={{ color: '#010101', fontSize: 16,color:'#010101' }}> 證件類別</Text>
          </View>
          <ScrollView>
            {data ? (
              <>
                {data.map((item, index) => (
                  <>
                    <TouchableOpacity
                      onPress={() => {
                        if (route.params.certificate == '1') {
                          setcertificate1(item.name);
                        } 
                         if (route.params.certificate == '2') {
                          setcertificate2(item.name);
                        } 
                         if (route.params.certificate == '3') {
                          setcertificate3(item.name);
                        }
                        navigation.push('UserUploadScreen', {
                          workidnumber1: route.params.workidnumber1,
                          workidnumber2: route.params.workidnumber2,
                          workidnumber3: route.params.workidnumber3,
                          selectedImage1: route.params.selectedImage1,
                          selectedImage2: route.params.selectedImage2,
                          selectedImage3: route.params.selectedImage3,
                          certificate1: route.params.certificate == '1' ? item.name : certificate1,
                          certificate2: route.params.certificate == '2' ? item.name : certificate2,
                          certificate3: route.params.certificate == '3' ? item.name : certificate3,
                        })
                      }}
                      style={{ width: sliderWidth, height: 60, backgroundColor: '#ffffff', justifyContent: 'center' }}>
                      <Text style={{ color: '#010101' }}> {item.name}</Text>
                    </TouchableOpacity>
                    <View style={{ height: 1, width: sliderWidth, backgroundColor: '#9e9e9e' }}>
                    </View>
                  </>
                ))}
                <View style={{ height: 40 }}></View>
              </>
            ) : (
              <></>
            )}
          </ScrollView>
        </View>
      )}
    </>
  )
};
export default UserClothingCategoryScreen;
