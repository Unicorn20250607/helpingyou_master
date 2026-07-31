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
    ScrollView, TextInput,
} from 'react-native';
import axios from '../../component/AxiosNet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';


import { sliderWidth } from '../../utils/style';
const SLIDER_WIDTH = Dimensions.get('window').width - 40;
const UserSelfScreen = ({ navigation }) => {

    const [self, setSelf] = useState();
    const [selfcomfirm, setSelfcomfirm] = useState();
    const isFocused = useIsFocused();
    async function fetchMyAPI() {
        var receive_user_id = await AsyncStorage.getItem('loginuid');
        const Getself = await axios.post('Apps/Getself', {
            uid: receive_user_id,
        })
        if (Getself) {
            // console.log('Getself' + Getself.data.data.self)
            setSelf(Getself.data.data.self);
            setSelfcomfirm(Getself.data.data.selfcomfirm);
        }
    }

    const confirm = async () => {
        var receive_user_id = await AsyncStorage.getItem('loginuid');
        const ChangeSelf = await axios.post('Apps/ChangeSelf', {
            uid: receive_user_id,
            self: self,
        })

        Alert.alert('提示', ChangeSelf.data.message, [
            { text: 'OK' },
        ]);
    };
    useEffect(() => {
        try {
            fetchMyAPI();
        } catch (e) {
            console.log(e);
        }
    }, [isFocused]);
    return (
        <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <ScrollView style={{ backgroundColor: '#ffffff' }} horizontal="false">
                <View style={{ flexDirection: 'column', justifyContent: 'center', padding: 15, }}>
                    <TextInput
                        value={self}
                        onChangeText={text => {
                            setSelf(text);
                        }}
                        multiline={true} textAlignVertical='top' style={{ padding: 10, height: 400, borderWidth: 1, justifyContent: 'flex-start',color:'#010101' }}></TextInput>
                    <Text style={{ marginBottom: 5, marginTop: 5, color: 'red', fontWeight: 'bold', }}>備注: 自我簡介只限於介紹個人/公司的資歷/經驗 或所提供的服務詳情，請勿輸入任何聯繫信息。多謝合作。（字數限制：200字）</Text>
                    <View style={{ width: 120, height: 40, borderRadius: 10, borderColor: '#dba807', borderWidth: 2, justifyContent: 'center', alignItems: 'center', marginTop: 5 }}>
                        {(selfcomfirm == '0') ? (
                            <Text style={{ color: '#dba807', fontWeight: 'bold' }}>狀態: 審核中</Text>
                        ) : (<Text style={{ color: '#dba807', fontWeight: 'bold' }}>狀態: 準備中</Text>)}
                    </View>
                </View>
                {/* <View style={{ width: sliderWidth, alignItems: 'center' }}>
                <TouchableOpacity onPress={() => confirm()} style={{ width: 200, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1F0B71' }}>
                    <Text style={{ fontSize: 18, color: '#ffffff', fontWeight: 'bold' }}>提交變更申請</Text>
                </TouchableOpacity>
            </View> */}
            </ScrollView>

            <View style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                marginBottom: 20
            }}>
                <TouchableOpacity onPress={() => {
                    confirm();
                    setSelfcomfirm(0)
                }} style={{ width: 200, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1F0B71' }}>
                    <Text style={{ fontSize: 18, color: '#ffffff', fontWeight: 'bold' }}>提交變更申請</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
export default UserSelfScreen;
