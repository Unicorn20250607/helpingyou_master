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
    Dimensions,ScrollView, TextInput,
  
} from 'react-native';
import axios from '../../component/AxiosNet';

import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';

import { sliderWidth } from '../../utils/style';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
const SLIDER_WIDTH = Dimensions.get('window').width;
const SLIDER_HEIGHT = Dimensions.get('window').height;
const UserLocationScreen = ({ navigation }) => {
    const [isLocation, setIsLocation] = useState([]);
    const confirm = async () => {
        var receive_user_id = await AsyncStorage.getItem('loginuid');

        console.log('receive_user_id' + receive_user_id);
        const ChangeLocation = await axios.post('Apps/ChangeLocation', {
            uid: receive_user_id,
            address: JSON.stringify(isLocation),
        })

        Alert.alert('提示', ChangeLocation.data.message, [
            { text: 'OK' },
        ]);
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
        <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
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
                        <Text style={{ fontSize: 16,color:'#010101' }}>香港島</Text>
                        <MaterialCommunityIcons
                            onPress={() => chkIsland()}
                            name={hkIsland ? 'menu-up' : 'menu-down'}
                            style={{ fontSize: 30,color:'#010101' }}>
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
                        }}></View>
                    <>
                        {hkIsland ? (
                            <View style={{ marginLeft: 20 }}>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                                <Text style={{ fontSize: 18,color:'#010101' }}>中西區</Text>
                                            </View>
                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>中環、</Text>
                                                <Text style={{color:'#010101'}}>金鐘、</Text>
                                                <Text style={{color:'#010101'}}>上環、</Text>
                                                <Text style={{color:'#010101'}}>西環、</Text>
                                                <Text style={{color:'#010101'}}>堅尼地城、</Text>
                                                <Text style={{color:'#010101'}}>西營</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30,
                                            color: isLocation.includes('中西區') ? '#2196f3' : '#010101',
                                        }}></Feather>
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
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
                                        width: sliderWidth - 40,
                                        justifyContent: 'space-between',
                                        marginBottom: 10,
                                        marginTop: 10,
                                    }} f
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
                                                <Text style={{ fontSize: 18,color:'#010101' }}>東區</Text>
                                            </View>

                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>北角、</Text>
                                                <Text style={{color:'#010101'}}>炮台山、</Text>
                                                <Text style={{color:'#010101'}}>太古、</Text>
                                                <Text style={{color:'#010101'}}>鰂魚涌、</Text>
                                                <Text style={{color:'#010101'}}>筲箕灣、</Text>
                                                <Text style={{color:'#010101'}}>柴灣</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('東區') ? '#2196f3' : '#010101',
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }
                                    }
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>南區</Text>
                                            </View>

                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>香港仔、</Text>
                                                <Text style={{color:'#010101'}}>鴨脷洲、</Text>
                                                <Text style={{color:'#010101'}}>薄扶林、</Text>
                                                <Text style={{color:'#010101'}}>赤柱、</Text>
                                                <Text style={{color:'#010101'}}>淺水灣</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('南區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>灣仔區</Text>
                                            </View>
                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>灣仔、</Text>
                                                <Text style={{color:'#010101'}}>銅鑼灣、</Text>
                                                <Text style={{color:'#010101'}}>跑馬地、</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('灣仔區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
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
                        <Text style={{ fontSize: 16,color:'#010101' }}>九龍西</Text>
                        <MaterialCommunityIcons
                            onPress={() => cKowloonWest()}
                            name={KowloonWest ? 'menu-up' : 'menu-down'}
                            style={{ fontSize: 30,color:'#010101' }}>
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
                        }}></View>
                    <>
                        {KowloonWest ? (
                            <View style={{ marginLeft: 20 }}>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>油尖旺區</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>旺角、</Text>
                                                <Text style={{color:'#010101'}}>太子、</Text>
                                                <Text style={{color:'#010101'}}>佐敦、</Text>
                                                <Text style={{color:'#010101'}}>油麻地、</Text>
                                                <Text style={{color:'#010101'}}>尖沙咀、</Text>
                                                <Text style={{color:'#010101'}}>大角咀</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('油尖旺區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                                <Text style={{ fontSize: 18,color:'#010101' }}>深水埗區</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>深水埗、</Text>
                                                <Text style={{color:'#010101'}}>長沙灣、</Text>
                                                <Text style={{color:'#010101'}}>美孚、</Text>
                                                <Text style={{color:'#010101'}}>荔枝角、</Text>
                                                <Text style={{color:'#010101'}}>南昌、</Text>
                                                <Text style={{color:'#010101'}}>石硤尾</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('深水埗區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>

                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                                <Text style={{ fontSize: 18,color:'#010101' }}>九龍城區</Text>
                                            </View>



                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>九龍城、</Text>
                                                <Text style={{color:'#010101'}}>九龍塘、</Text>
                                                <Text style={{color:'#010101'}}>紅磡、</Text>
                                                <Text style={{color:'#010101'}}>黃埔、</Text>
                                                <Text style={{color:'#010101'}}>何文田、</Text>
                                                <Text style={{color:'#010101'}}>土瓜灣</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('九龍城區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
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
                        <Text style={{ fontSize: 16,color:'#010101' }}>九龍東</Text>
                        <MaterialCommunityIcons
                            onPress={() => cKowloonEast()}
                            name={KowloonEast ? 'menu-up' : 'menu-down'}
                            style={{ fontSize: 30,color:'#010101' }}>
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
                        }}></View>
                    <>
                        {KowloonEast ? (
                            <View style={{ marginLeft: 20 }}>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                                <Text style={{ fontSize: 18,color:'#010101' }}>觀塘區</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>觀塘、</Text>
                                                <Text style={{color:'#010101'}}>秀茂坪、</Text>
                                                <Text style={{color:'#010101'}}>九龍灣、</Text>
                                                <Text style={{color:'#010101'}}>牛頭角、</Text>
                                                <Text style={{color:'#010101'}}>藍田、</Text>
                                                <Text style={{color:'#010101'}}>油塘</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('觀塘區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>
                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>黃大仙區</Text>
                                            </View>
                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>黃大仙、</Text>
                                                <Text style={{color:'#010101'}}>樂富、</Text>
                                                <Text style={{color:'#010101'}}>慈雲山、</Text>
                                                <Text style={{color:'#010101'}}>鑽石山、</Text>
                                                <Text style={{color:'#010101'}}>彩虹、</Text>
                                                <Text style={{color:'#010101'}}>新蒲崗</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('黃大仙區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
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
                        <Text style={{ fontSize: 16,color:'#010101' }}>新界西</Text>
                        <MaterialCommunityIcons
                            onPress={() => cNewTerritoriesWest()}
                            name={NewTerritoriesWest ? 'menu-up' : 'menu-down'}
                            style={{ fontSize: 30,color:'#010101' }}>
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
                        }}></View>
                    <>
                        {NewTerritoriesWest ? (
                            <View style={{ marginLeft: 20 }}>

                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>元朗</Text>
                                            </View>



                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>元朗、</Text>
                                                <Text style={{color:'#010101'}}>洪水橋、</Text>
                                                <Text style={{color:'#010101'}}>錦田、</Text>
                                                <Text style={{color:'#010101'}}>八鄉、</Text>
                                                <Text style={{color:'#010101'}}>落馬洲</Text>
                                            </View>
                                        </View>

                                    </View>
                                    <Feather name='check' style={{
                                        fontSize: 30, color: isLocation.includes('元朗') ? '#2196f3' : '#010101'
                                    }}></Feather>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>



                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>天水圍</Text>
                                            </View>



                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>天水圍、</Text>
                                                <Text style={{color:'#010101'}}>流浮山、</Text>
                                                <Text style={{color:'#010101'}}>屏山、</Text>
                                                <Text style={{color:'#010101'}}>廈村</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('天水圍') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>




                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>屯門區</Text>
                                            </View>



                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>屯門、</Text>
                                                <Text style={{color:'#010101'}}>藍地、</Text>
                                                <Text style={{color:'#010101'}}>黃金海岸、</Text>
                                                <Text style={{color:'#010101'}}>大欖、</Text>
                                                <Text style={{color:'#010101'}}>小欖</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <Feather name='check' style={{
                                        fontSize: 30, color: isLocation.includes('屯門區') ? '#2196f3' : '#010101'
                                    }}></Feather>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>


                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>葵涌</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>葵芳、</Text>
                                                <Text style={{color:'#010101'}}>葵涌、</Text>
                                                <Text style={{color:'#010101'}}>葵興、</Text>
                                                <Text style={{color:'#010101'}}>荔景</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('葵涌') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>


                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>青衣</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>青衣</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('青衣') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>荃灣區</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>荃灣、</Text>
                                                <Text style={{color:'#010101'}}>大窩口、</Text>
                                                <Text style={{color:'#010101'}}>深井、</Text>
                                                <Text style={{color:'#010101'}}>馬灣、</Text>
                                                <Text style={{color:'#010101'}}>汀九</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>

                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('荃灣區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>

                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>離島區</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>東涌、</Text>
                                                <Text style={{color:'#010101'}}>大嶼山、</Text>
                                                <Text style={{color:'#010101'}}>愉景灣、</Text>
                                                <Text style={{color:'#010101'}}>機場、</Text>
                                                <Text style={{color:'#010101'}}>離島</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>

                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('離島區') ? '#2196f3' : '#010101'
                                        }}></Feather>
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
                        <Text style={{ fontSize: 16,color:'#010101' }}>新界東</Text>
                        <MaterialCommunityIcons
                            onPress={() => cNewTerritoriesEast()}
                            name={NewTerritoriesEast ? 'menu-up' : 'menu-down'}
                            style={{ fontSize: 30,color:'#010101' }}>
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
                        }}></View>
                    <>

                        {NewTerritoriesEast ? (
                            <View style={{ marginLeft: 20 }}>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>北區</Text>
                                            </View>



                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>上水、</Text>
                                                <Text style={{color:'#010101'}}>粉嶺、</Text>
                                                <Text style={{color:'#010101'}}>沙頭角、</Text>
                                                <Text style={{color:'#010101'}}>古洞、</Text>
                                                <Text style={{color:'#010101'}}>軍地</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>

                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('北區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>大埔區</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>大埔、</Text>
                                                <Text style={{color:'#010101'}}>太和、</Text>
                                                <Text style={{color:'#010101'}}>大尾篤</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>

                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('大埔區') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>沙田</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>沙田、</Text>
                                                <Text style={{color:'#010101'}}>火炭、</Text>
                                                <Text style={{color:'#010101'}}>大學、</Text>
                                                <Text style={{color:'#010101'}}>沙田圍、</Text>
                                                <Text style={{color:'#010101'}}>石門</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('沙田') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>馬鞍山</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>馬鞍山、</Text>
                                                <Text style={{color:'#010101'}}>烏溪沙、</Text>
                                                <Text style={{color:'#010101'}}>恆安、</Text>
                                                <Text style={{color:'#010101'}}>大水坑</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('馬鞍山') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>大圍</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>大圍、</Text>
                                                <Text style={{color:'#010101'}}>車公廟</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('大圍') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>西貢</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>西貢、</Text>
                                                <Text style={{color:'#010101'}}>清水灣、</Text>
                                                <Text style={{color:'#010101'}}>大網仔、</Text>
                                                <Text style={{color:'#010101'}}>科大、</Text>
                                                <Text style={{color:'#010101'}}>大坳門</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('西貢') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                    }}></View>
                                <TouchableOpacity
                                    style={{
                                        flexDirection: 'row', alignItems: 'center',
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
                                    }}
                                >
                                    <View>
                                        <View
                                            style={{
                                                flexDirection: 'row',
                                                backgroundColor: '#ffffff',
                                                marginBottom: 5,
                                                marginTop: 5,
                                            }}>

                                            <View>
                                                <Text style={{ fontSize: 18,color:'#010101' }}>將軍澳</Text>
                                            </View>


                                        </View>
                                        <View style={{ backgroundColor: '#ffffff' }}>
                                            <View style={{ flexDirection: 'row' }}>
                                                <Text style={{color:'#010101'}}>將軍澳、</Text>
                                                <Text style={{color:'#010101'}}>寶琳、</Text>
                                                <Text style={{color:'#010101'}}>調景嶺、</Text>
                                                <Text style={{color:'#010101'}}>坑口、</Text>
                                                <Text style={{color:'#010101'}}>日出康城</Text>
                                            </View>
                                        </View>
                                    </View>
                                    <View>
                                        <Feather name='check' style={{
                                            fontSize: 30, color: isLocation.includes('將軍澳') ? '#2196f3' : '#010101'
                                        }}></Feather>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        height: 1,
                                        backgroundColor: '#010101',
                                        width: '96%',
                                        marginTop: 15,
                                        marginBottom: 10,
                                    }}></View>
                            </View>
                        ) : (
                            <></>
                        )}

                    </>

                </View>

                <View style={{ height: 60 }}></View>
            </ScrollView>
            <View style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                marginBottom: 20,
            }}>
                <TouchableOpacity onPress={() => {
                    confirm();
                }} style={{ width: 200, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1F0B71' }}>
                    <Text style={{ fontSize: 18, color: '#ffffff', fontWeight: 'bold' }}>提交變更申請</Text>
                </TouchableOpacity>

            </View>

        </View>
    );
};
export default UserLocationScreen;
