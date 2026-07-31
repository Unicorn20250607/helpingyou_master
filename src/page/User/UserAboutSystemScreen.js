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
  ScrollView,
  
} from 'react-native';


import { sliderWidth } from '../../utils/style';
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const UserAboutSystemScreen = ({ navigation }) => {

  const confirm = () => {

    Alert.alert('提示', '如需更改服務類別，請發送新類別的證明文件給予客戶作審核。');
  }
  return (
    <ScrollView horizontal="false">
      <View style={{ flexDirection: 'column', justifyContent: 'center', padding: 10, backgroundColor: '#ffffff' }}>
        <View style={{ marginBottom: 5, flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center', marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/1.png')}></Image>
          <Text style={{color:'#010101',fontWeight:'bold',fontSize:16}}>會員系統</Text>
        </View>
        <Text style={{ marginBottom: 5,color:'#010101' }}>所有會員需共同維護幫緊你的良好聲譽，提供合理價格的服務。</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>請主動並盡快聯繫客戶，了解其需求，並向客戶報價。</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>柯打完成後，邀請用戶評分。</Text>
        <Text style={{ marginBottom: 15,color:'#010101' }}>柯打完成後，請於應用程式內記錄交易金額。</Text>

        <View style={{ marginBottom: 5, flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center', marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/2.png')}></Image>
          <Text style={{color:'#010101',fontWeight:'bold',fontSize:16}}>會員守則</Text>
        </View>
        <Text style={{color:'#010101'}}>如有觸犯以下8項，我們會先聯絡師傅了解，情況嚴重者，會先停用帳號，待查証後再作處理，共同建立良好聲譽。</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>1. 被客戶投訴所接柯打爛尾或失約</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>2. 多次被客戶評分1-2星</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>3. 多次沒有主動聯絡客戶及報價</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>4. 多次被客戶投訴</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>5. 同時使用多個帳號</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>6. 以假柯打騙取評分</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>7. 以沒有牌照的師傅去處理需要牌照的柯打</Text>
        <Text style={{ marginBottom: 15,color:'#010101' }}>8. 向客戶提出虛假陳述或聲明，例如聲稱本平台與師傅拆佣等。如三個月沒有登入或使用，系統亦會自動停止有關帳號。如因觸犯會員守則而被停用帳號，所有已購買項目的費用不作退還。</Text>
        <View style={{ marginBottom: 5, flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center', marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/3.png')}></Image>
          <Text style={{color:'#010101',fontWeight:'bold',fontSize:16}}>付費會員與免費會員</Text>
        </View>
        <Text style={{ marginBottom: 5,color:'#010101' }}>1. 黃金會員將會比普通會員早獲得新柯打通知。
        </Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>2. 註冊會員只可瀏覽柯打資料，但不可報價或接單。</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>3. 只有黃金會員可於用户中心內的作品展示中上載作品展示，供用戶參考。
        </Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>4. 只有黃金會員報價後可直接取得用户聯絡電話，更快成交客戶。</Text>
        {/* <Text style={{ marginBottom: 5,color:'#010101' }}>5. 月費會員可於報價前查看到該柯打已有多少會員報價。</Text> */}
        {/* <Text style={{ marginBottom: 15,color:'#010101' }}>6. 月費會員可於報價前查看到該柯打已有多少會員報價。</Text> */}


        {/* <View style={{ marginBottom: 5, flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center', marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/4.png')}></Image>
          <Text>鑽石的使用說明</Text>
        </View> */}
        {/* <Text style={{ marginBottom: 5,color:'#010101' }}>1. 當每天報價次數使用完時，可消耗鑽石接額外柯打。</Text>
        <Text style={{ marginBottom: 5,color:'#010101' }}>2.部份柯打需要鑽石才能報價。</Text>
        <Text style={{ marginBottom: 15,color:'#010101' }}>3.消耗鑽石接柯打，代表會員擁有多一個報價機會，即使會員最後未被客戶選中負責有關柯打，鑽石也不會退還。</Text> */}
        {/* <View style={{  flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center',marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/5.png')}></Image>
          <Text>「優先權」功能說明</Text>
        </View> */}
        {/* <Text style={{marginBottom: 15}}>當有相關服務類別的柯打發出時，擁有優先權的月費會員，將比其他月費會員會提早15-30分鐘接收到柯打通知，優先決定是否報價。每一個「優先權」可選擇一個服務區域的一個服務類別。</Text> */}
        <View style={{ flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center', marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/6.png')}></Image>
          <Text style={{color:'#010101',fontWeight:'bold',fontSize:16}}>評分評語功能說明</Text>
        </View>
        <Text style={{ marginBottom: 15,color:'#010101' }}>會員完成柯打後，可被客戶評分及評語。會員的評語記錄會被保留，被共他的客戶查看。擁有良好評語記錄的會員，較有機會吸引被將來客戶選擇。我們設有4項評分範圍，分別為守時交帶、服務態度、技術技巧、價格合理，以供客戶參考。</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', width: sliderWidth - 20, height: 40, borderWidth: 1, borderColor: '#f0d77c', borderRadius: 10, justifyContent: 'center', marginBottom: 15 }}>
          <Image
            style={{ width: 30, height: 30 }}
            source={require('../../Imgmember/7.png')}></Image>
          <Text style={{color:'#010101',fontWeight:'bold',fontSize:16}}>柯打派送的優先次序</Text>
        </View>
        {/* <View style={{ flexDirection: 'row', alignItems: 'center',marginBottom: 5}}>
          <Text style={{color:'#010101'}}>第一組派送：黑鑽會員
          </Text>
          <Image
            style={{ width: 40, height: 24 }}
            source={require('../../Imgmember/diamond.png')}></Image>
        </View> */}
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5  }}>
          <Text style={{color:'#010101'}}>     最優先派送柯打：黃金會員</Text>
          <Image
            style={{ width: 40, height: 24 }} 
            source={require('../../img/level2.png')}></Image>
        </View> 
        <View style={{ flexDirection: 'row', alignItems: 'center',marginBottom: 5 }}>
          <Text style={{color:'#010101'}}>     次優先派送柯打：普通會員</Text>
          <Image
            style={{ width: 40, height: 24 }} 
            source={require('../../img/level1.png')}></Image>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center',marginBottom: 5  }}>
          <Text style={{color:'#010101'}}>只可瀏覽柯打資料：註冊會員 </Text>
          <Image
            style={{ width: 40, height: 24 }}
            source={require('../../img/level0.png')}></Image>
        </View>
      </View>
    </ScrollView>
  );
};
export default UserAboutSystemScreen;
