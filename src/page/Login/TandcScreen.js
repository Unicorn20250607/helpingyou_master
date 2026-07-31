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
import { getUniqueId } from 'react-native-device-info';
import JPush from 'jpush-react-native';
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
import { sliderWidth } from '../../utils/style';
const SLIDER_HEIGHT = Dimensions.get('window').height;
const TandcScreen = ({ route, navigation }) => {
  return (
    <View>
      <ScrollView
        style={{ height: '100%', backgroundColor: '#ffffff' }}>
        <Text
          style={{
            color: '#010101',
            fontSize: 16,
            fontWeight: 'bold',
            margin: 5,
          }}>
          私隱政策
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          1. 我們可能會收集、持有、處理及/或使用關於您的以下數據:
          您的姓名、電郵地址、電話號碼;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          您用以使用幫緊你
          的設備的詳細信息,包括您的IP地址或其它唯一的設備標識信息;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          根據您對幫緊你的使用,您提供的任何其他信息;以及如果您與我們聯繫,有關的通信記錄.
        </Text>

        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          如果您幫緊你的註冊師傅,我們還可能收集、持有、處理及/或使用關於您的以下數據:
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          您的聯繫方式、其他註冊或簡介信息,以及關於您使用幫緊你的報告;
          向您收取和支付費用（如適用）所需的詳細信息;
          評級信息（當其他幫緊你用戶可以對您作爲註冊師傅作出評價時）.
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          您瞭解及知曉本隱私政策不適用於任何我們未有索取而您透過幫緊你或其他途徑向我們提供的資料.所有未經索取的資料應被視爲非機密資料,而我們可在沒有限制或署名的情況下任意複製、使用、向其他人披露及分發該等未經索取的資料.
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          2. 調查任何就有關服務的投訴或潛在的違約;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          如適用及受限於相關條例的規定,向您提供促銷和宣傳資料以便您能享用作爲幫緊你用戶可享用的益處;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          向您推銷和/或交互推銷有關我們認為您可能感興趣的任何產品或服務只在您已提供相關條例所要求的同意的前提下,在下文條款4所述的情況下向您提供私人通訊、促銷及宣傳訊息及其他信息;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          確認已通過接收和使用促銷和宣傳資料而曾經受益
          的幫緊你用戶;為您設計和提供關於上述目的的產品和服務;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          3.
          我們一般只允許我們的授權員工取讀您的個人信息和數據,並且我們僅在以下情況下向第三方披露您的個人信息
          和數據:
          在保密責任下,披露及/或移轉資料及/或數據給任何經我們正式授權使用該個人資料及/或數據和會利便幫緊你上的有關服務的第三方供應商或外部服務供應商;
          披露及/或移轉資料及/或數據給經我們授權使用該個人資料及/或數據的我們的代理商;
          披露及/或移轉資料及/或數據給購買或計劃購買我們全部或部分業務、產品組合或其他資產的第三方;
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          給任何公共機構或執法機構,包括,例如,當我們懷疑您犯下任何刑事罪行時、當我們懷疑
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          4.
          如果您已向我們提供相關條例所要求就我們使用您的個人資料作該項目的的同意（包括表示不反對）,我們可能會根據您提供給我們的個人信息和數據不時向您發送私人通訊、宣傳/促銷資料及訊息.我們可能會使用您的信息和數據作直接促銷之用及我們需要您按相關條例所要求的同意（包括表示不反對）使用您的個人資料作該目的.
          我們可能會促銷以下類別的服務、產品和標的:
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          關於我們認為您可能感興趣的任何產品或服務;我們及我們的廣告商提供的品和服務（根據具體情況,您可以在相關品和服務的相關廣告及/或宣傳或促銷資料中找到有關我們和我們的廣告商的名稱）;以及用於慈善及/或非牟利用途的捐贈和貢獻.
        </Text>
        <Text style={{ color: '#010101', margin: 10, fontSize: 16 }}>
          5.
          我們採取足夠的措施防止您的個人信息遭受未經授權的取覽、意外丟失或毀壞.如果我們給您（或您選擇）一個密碼,讓您可以取覽有關服務的特定部分,您有責任保持該密碼的機密性.我們要求您不向任何人分享您的密碼.
        </Text>
     

        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
          style={{
            borderRadius: 5,
            // backgroundColor: '#FF9800',
            width: SLIDER_WIDTH + 30,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
          }}>      
          <Image
                  style={{ width: 180, height: 180 }}
                  resizeMode="contain"
                  source={require('../../img/agree.png')}
                />
              
          {/* <Text
            style={{
              fontSize: 22,
              color: '#ffffff',
            }}>
            同意
          </Text> */}
        </TouchableOpacity>
        <View style={{height:70}}></View>
      </ScrollView>
   
      {/* <View
        style={{
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 2,
          },
          shadowOpacity: 0.25,
          shadowRadius: 3.84,

          elevation: 5,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
          style={{
            borderRadius: 5,
            backgroundColor: '#FF9800',
            width: SLIDER_WIDTH + 30,
            height: 40,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontSize: 22,
              color: '#ffffff',
            }}>
            同意
          </Text>
        </TouchableOpacity>
      </View> */}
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
export default TandcScreen;
