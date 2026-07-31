import React, { useEffect, useState } from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  ActivityIndicator,
  Alert,
  
} from 'react-native';
import { Icon } from 'react-native-elements';
import { fonts } from 'react-native-elements/dist/config';
import { color } from 'react-native-elements/dist/helpers';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import { useIsFocused } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
import Octicons from 'react-native-vector-icons/Octicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { sliderWidth } from '../../utils/style';
import { launchImageLibrary as _launchImageLibrary, launchCamera as _launchCamera } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from '../../component/AxiosNet';

// const [list, setList] = useState('');
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;
let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;
const UserCenterScreen = ({ route, navigation }) => {
  const [isShow, setIsshow] = useState(false);
  const [memberType, setmemberType] = useState('');
  const [userImage, setUserImage] = useState('');
  const [userUploadImage, setUserUploadImage] = useState('');
  const [phone, setPhone] = useState('');
  const [allnumber, setAllnumber] = useState('');
  const [like, setLike] = useState('');
  const [address, setAddress] = useState('');
  const [skill, setSkill] = useState('');
  const isFocused = useIsFocused();
  const [isLoading, seIsLoading] = useState(true);
  const openImagePicker = () => {
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      maxHeight: 2000,
      maxWidth: 2000,
    };
    launchImageLibrary(options, handleResponse);
  };
  const handleCameraLaunch = () => {
    const options = {
      mediaType: 'photo',
      includeBase64: false,
      selectionLimit: 1,
      maxHeight: 2000,
      maxWidth: 2000,
    };
    launchCamera(options, handleResponse);
  };
  const handleResponse = (response) => {
    if (response.didCancel) {
      console.log('User cancelled image picker');
    } else if (response.error) {
      console.log('Image picker error: ', response.error);
    } else {
      let imageUri = response.uri || response.assets?.[0]?.uri;
      let body = new FormData();
      body.append('photo', { uri: imageUri, name: 'photo.png', filename: 'imageName.png', type: 'image/png' });
      body.append('Content-Type', 'image/png');
      fetch('https://helpingyou.top/upload.php', {
        method: 'POST', headers: {
          "Content-Type": "multipart/form-data",
          "otherHeader": "foo",
        }, body: body
      })
        .then((res) => res.json())
        .then((res) => {
          // console.log("response" + JSON.stringify(res));
          if (res.status == 1) {
            setIsshow(false)
          }
          console.log('userImage' + userImage)
          setUserUploadImage("https://helpingyou.top/" + res.imageuri)
          setUserImage(imageUri);
          setIsshow(false)

        })
        .catch((e) => console.log(e))
        // .done()
    }
  };
  async function fetchMyAPI() {
    var receive_user_id = await AsyncStorage.getItem('loginuid');
    const GetUser = await axios.post('Apps/GetUser', {
      uid: receive_user_id,
    })
    if (GetUser) {
      setmemberType(GetUser.data.data.level)
      setUserImage(GetUser.data.data.userImage)
      setPhone(GetUser.data.data.phone)
      setAllnumber(GetUser.data.data.allnumber)
      setLike(GetUser.data.data.like)
      setAddress(GetUser.data.data.address)
      setSkill(GetUser.data.data.skill)
    }
  }
  const truncateAddress = (str) => {
    if (!str) return ''; // 处理空值
    const maxLength = 15;
    return str.length > maxLength ? str.substring(0, maxLength) + '...  ]' : str;
  };

  const confirm = async () => {
    if (!userUploadImage) {
      Alert.alert('提示', '請上傳新圖片', [
        { text: 'OK' },
      ]);
    } else {
      var receive_user_id = await AsyncStorage.getItem('loginuid');
      console.log('receive_user_id' + receive_user_id);
      const ChangeUserImage = await axios.post('Apps/ChangeUserImage', {
        uid: receive_user_id,
        userImage: userUploadImage,
      })
      Alert.alert('提示', ChangeUserImage.data.message, [
        { text: 'OK' },
      ]);
      setUserUploadImage('');
    }
  }
  useEffect(() => {
    // unsubscribe();  
    seIsLoading(true);
    try {

      fetchMyAPI().then(() => seIsLoading(false));
    } catch (e) {
      console.log(e);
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
        <ScrollView style={{ backgroundColor: '#ffffff' }}>
          <View style={{ flexDirection: 'column', alignItems: 'center', marginTop: 15, backgroundColor: '#ffffff',  }}>
            <View style={{ flexDirection: 'column', justifyContent: 'space-between', margin: 10, alignItems: 'center', borderWidth: 1, padding: 10 }}>
              <Text style={{ fontSize: 18, marginBottom: 10 ,color:'#010101'}}>服務區域</Text>
              <Text style={{ fontSize: 18,color:'#010101' }}>
                {address}
              </Text>
            </View>
          </View>
        </ScrollView>
      )}
    </>

  );
};

export default UserCenterScreen;
