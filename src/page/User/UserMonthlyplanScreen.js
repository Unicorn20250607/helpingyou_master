import React, { useEffect, useState } from 'react';
import {
  View,
  useWindowDimensions,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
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

// const [list, setList] = useState('');
const windowWidth = Dimensions.get('window').width - 80;
const windowHeight = Dimensions.get('window').height / 2;
const UserCenterScreen = ({ route, navigation }) => {

  return (
    <View style={{ flexDirection: 'column', alignItems: 'center', marginTop: 120, height: windowHeight, justifyContent: 'center', width: '100%' }}>
      <View style={{ borderColor: '#010101', borderWidth: 1, width: windowWidth, height: windowHeight,alignItems:'center' }}>
        <View style={{ width: '100%', backgroundColor: '#feffd3', marginTop: 30, }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1F0B71', marginLeft: 20 }}>計劃形式:&emsp;&emsp;&emsp;月費計劃</Text>
        </View>
        <View style={{ width: '100%', marginTop: 30, }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1F0B71', marginLeft: 20 }}>計劃開始日期:&emsp;01/04/2025</Text>
        </View>

        <View style={{ width: '100%', marginTop: 30, }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1F0B71', marginLeft: 20 }}>計劃到期日期:&emsp;05/04/2025</Text>
        </View>

        <View style={{ width: '100%', marginTop: 30, }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#1F0B71', marginLeft: 20 }}>備註:月費計劃會自動續期一個月，如需更改付費計劃，可於主頁點擊更改，新計劃會於現有結束後再開始。</Text>
        </View>

        <TouchableOpacity onPress={() => navigation.navigate('UserCenterScreen')}  style={{ width: '90%', height: 40, backgroundColor: '#fac613', marginTop: 280, borderRadius: 10, alignItems: 'center', justifyContent: 'center', position: 'relative', flexDirection: 'column-reverse', }}>
        <Text style={{ color: '#1F0B71', fontSize: 16, fontWeight: 'bold', }}>返回主頁  </Text>
      </TouchableOpacity>
      </View>
    </View>
  );
};

export default UserCenterScreen;
