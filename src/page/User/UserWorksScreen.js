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
    StyleSheet
} from 'react-native';
import axios from '../../component/AxiosNet';

import { useSelector, useDispatch } from 'react-redux';
import { setUserToken, setUserId } from '../../redux/actions';

import { useIsFocused } from '@react-navigation/native';

import Icon from 'react-native-vector-icons/MaterialIcons';
import EIcon from 'react-native-vector-icons/EvilIcons';
import OIcon from 'react-native-vector-icons/Octicons';
import { uri } from '@env';

import { sliderWidth } from '../../utils/style';
import { launchImageLibrary as _launchImageLibrary, launchCamera as _launchCamera } from 'react-native-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
const SLIDER_WIDTH = Dimensions.get('window').width;
const SLIDER_HEIGHT = Dimensions.get('window').height;
let launchImageLibrary = _launchImageLibrary;
let launchCamera = _launchCamera;

// 封装带关闭按钮的图片组件
const ImageWithCloseButton = ({ imageUri, imageIndex, onClear, onSelect }) => {
    return (
        <View style={styles.imageContainer}>
            {/* 图片区域 */}
            <TouchableOpacity 
                style={styles.imageWrap}
                onPress={onSelect}
            >
                <Image 
                    style={styles.image} 
                    source={{ uri: imageUri }}
                    resizeMode="cover"
                />
            </TouchableOpacity>
            
            {/* 右上角X按钮 */}
            <TouchableOpacity
                style={styles.closeButton}
                onPress={() => onClear(imageIndex)} // 传递图片序号
            >
                <Icon 
                    name="close" 
                    size={20} 
                    color="#ffffff" 
                />
            </TouchableOpacity>
        </View>
    );
};

const UserWorksScreen = ({ navigation }) => {

    const [selectedImage1, setSelectedImage1] = useState();
    const [selectedImage2, setSelectedImage2] = useState();
    const [selectedImage3, setSelectedImage3] = useState();
    const [selectedImage4, setSelectedImage4] = useState();
    const [selectedImage5, setSelectedImage5] = useState();
    const [selectedImage6, setSelectedImage6] = useState();
    const [uploadImage1, setUploadImage1] = useState();
    const [uploadImage2, setUploadImage2] = useState();
    const [uploadImage3, setUploadImage3] = useState();
    const [uploadImage4, setUploadImage4] = useState();
    const [uploadImage5, setUploadImage5] = useState();
    const [uploadImage6, setUploadImage6] = useState();
    const [ImageKey, setImageKey] = useState(false);
    const [isShow, setIsshow] = useState(false);

    // ✅ 1. 新增：删除图片的确认逻辑（含后端接口调用）
    const handleClearImage = async (imageIndex) => {
        // 弹出确认提示框
        Alert.alert(
            '提示',
            '你確定要刪除這張圖片嗎？',
            [
                {
                    text: '取消',
                    style: 'cancel'
                },
                {
                    text: '確定',
                    onPress: async () => {
                        try {
                            // ✅ 2. 调用后端删除接口（你只需替换这里的接口地址和参数）
                            const master_user_id = await AsyncStorage.getItem('loginuid');
                            
                            // --------------------------
                            // 这里是后端接口调用位置（请替换为你的实际接口）
                            // --------------------------
                           
                            const deleteResponse = await axios.post(
                                'Apps/DeleteWorkImage', // 替换为你的删除接口
                                {
                                    uid: master_user_id,          // 用户ID
                                    imageIndex: imageIndex,       // 图片序号（1-6）
                                    imageUrl: getUploadImageByIndex(imageIndex) // 图片URL（可选）
                                }
                            );
                            
                            // 可选：根据后端返回结果处理
                            if (deleteResponse.data.code === 200) {
                                Alert.alert('提示', `${deleteResponse.data.message}`);
                            } else {
                                Alert.alert('提示', `${deleteResponse.data.message}`);
                                return; // 后端删除失败则不清除本地状态
                            }
                            // --------------------------
                            // 后端接口调用结束
                            // --------------------------

                            // 清除本地图片状态
                            clearImage(imageIndex);
                        } catch (error) {
                            console.error('删除图片接口调用失败：', error);
                            Alert.alert('錯誤', '刪除圖片失敗，請稍後再試');
                        }
                    }
                }
            ],
            { cancelable: true }
        );
    };

    // 根据序号获取对应的uploadImage值（供后端接口使用）
    const getUploadImageByIndex = (index) => {
        switch (index) {
            case 1: return uploadImage1;
            case 2: return uploadImage2;
            case 3: return uploadImage3;
            case 4: return uploadImage4;
            case 5: return uploadImage5;
            case 6: return uploadImage6;
            default: return '';
        }
    };

    // 清除本地图片状态
    const clearImage = (index) => {
        switch (index) {
            case 1:
                setSelectedImage1(null);
                setUploadImage1(null);
                break;
            case 2:
                setSelectedImage2(null);
                setUploadImage2(null);
                break;
            case 3:
                setSelectedImage3(null);
                setUploadImage3(null);
                break;
            case 4:
                setSelectedImage4(null);
                setUploadImage4(null);
                break;
            case 5:
                setSelectedImage5(null);
                setUploadImage5(null);
                break;
            case 6:
                setSelectedImage6(null);
                setUploadImage6(null);
                break;
            default:
                break;
        }
    };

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
                    if (res.status == 1) {
                        setIsshow(false)
                    }
                    if (ImageKey == '1') {
                        setUploadImage1("https://helpingyou.top/" + res.imageuri)
                        setSelectedImage1(imageUri);
                    } else if (ImageKey == '2') {
                        setUploadImage2("https://helpingyou.top/" + res.imageuri)
                        setSelectedImage2(imageUri);
                    } else if (ImageKey == '3') {
                        setUploadImage3("https://helpingyou.top/" + res.imageuri)
                        setSelectedImage3(imageUri);
                    } else if (ImageKey == '4') {
                        setUploadImage4("https://helpingyou.top/" + res.imageuri)
                        setSelectedImage4(imageUri);
                    } else if (ImageKey == '5') {
                        setUploadImage5("https://helpingyou.top/" + res.imageuri)
                        setSelectedImage5(imageUri);
                    } else if (ImageKey == '6') {
                        setUploadImage6("https://helpingyou.top/" + res.imageuri)
                        setSelectedImage6(imageUri);
                    }
                    setIsshow(false)
                })
                .catch((e) => console.log(e))
                // .done()
        }
    };

    const isFocused = useIsFocused();
    async function fetchMyAPI() {
        var master_user_id = await AsyncStorage.getItem('loginuid');

        const GetWorkImage = await axios.post('Apps/GetWorkImage', {
            uid: master_user_id,
        })
        console.log(GetWorkImage.data)
        if (GetWorkImage) {
            if (GetWorkImage.data.data.worksImage1) {
                setSelectedImage1(GetWorkImage.data.data.worksImage1)
            }
            if (GetWorkImage.data.data.worksImage2) {
                setSelectedImage2(GetWorkImage.data.data.worksImage2)
            }
            if (GetWorkImage.data.data.worksImage3) {
                setSelectedImage3(GetWorkImage.data.data.worksImage3)
            }
            if (GetWorkImage.data.data.worksImage4) {
                setSelectedImage4(GetWorkImage.data.data.worksImage4)
            }
            if (GetWorkImage.data.data.worksImage5) {
                setSelectedImage5(GetWorkImage.data.data.worksImage5)
            }
            if (GetWorkImage.data.data.worksImage6) {
                setSelectedImage6(GetWorkImage.data.data.worksImage6)
            }
        }
    }

    const confirm = async () => {
        var master_user_id = await AsyncStorage.getItem('loginuid');

        const Register = await axios.post('Apps/UploadWorkImage', {
            uid: master_user_id,
            worksImage1: uploadImage1,
            worksImage2: uploadImage2,
            worksImage3: uploadImage3,
            worksImage4: uploadImage4,
            worksImage5: uploadImage5,
            worksImage6: uploadImage6,
        })

        Alert.alert('提示', Register.data.message, [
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
                <View style={{ marginTop: 20 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
                        {/* 图片1：带X按钮 */}
                        {(!selectedImage1) ? (
                            <TouchableOpacity onPress={() => {
                                setIsshow(true);
                                setImageKey(1);
                            }}
                                style={styles.emptyImageWrap}>
                                <Image style={styles.emptyImage} source={require('../../img/smphoto.png')}></Image>
                            </TouchableOpacity>
                        ) : (
                            <ImageWithCloseButton
                                imageUri={selectedImage1}
                                imageIndex={1}
                                onClear={handleClearImage}
                                onSelect={() => {
                                    setIsshow(true);
                                    setImageKey(1);
                                }}
                            />
                        )}

                        {/* 图片2：带X按钮 */}
                        {(!selectedImage2) ? (
                            <TouchableOpacity onPress={() => {
                                setIsshow(true);
                                setImageKey(2);
                            }}
                                style={styles.emptyImageWrap}>
                                <Image style={styles.emptyImage} source={require('../../img/smphoto.png')}></Image>
                            </TouchableOpacity>
                        ) : (
                            <ImageWithCloseButton
                                imageUri={selectedImage2}
                                imageIndex={2}
                                onClear={handleClearImage}
                                onSelect={() => {
                                    setIsshow(true);
                                    setImageKey(2);
                                }}
                            />
                        )}
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 20 }}>
                        {/* 图片3：带X按钮 */}
                        {(!selectedImage3) ? (
                            <TouchableOpacity onPress={() => {
                                setIsshow(true);
                                setImageKey(3);
                            }}
                                style={styles.emptyImageWrap}>
                                <Image style={styles.emptyImage} source={require('../../img/smphoto.png')}></Image>
                            </TouchableOpacity>
                        ) : (
                            <ImageWithCloseButton
                                imageUri={selectedImage3}
                                imageIndex={3}
                                onClear={handleClearImage}
                                onSelect={() => {
                                    setIsshow(true);
                                    setImageKey(3);
                                }}
                            />
                        )}

                        {/* 图片4：带X按钮 */}
                        {(!selectedImage4) ? (
                            <TouchableOpacity onPress={() => {
                                setIsshow(true);
                                setImageKey(4);
                            }}
                                style={styles.emptyImageWrap}>
                                <Image style={styles.emptyImage} source={require('../../img/smphoto.png')}></Image>
                            </TouchableOpacity>
                        ) : (
                            <ImageWithCloseButton
                                imageUri={selectedImage4}
                                imageIndex={4}
                                onClear={handleClearImage}
                                onSelect={() => {
                                    setIsshow(true);
                                    setImageKey(4);
                                }}
                            />
                        )}
                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 20 }}>
                        {/* 图片5：带X按钮 */}
                        {(!selectedImage5) ? (
                            <TouchableOpacity onPress={() => {
                                setIsshow(true);
                                setImageKey(5);
                            }}
                                style={styles.emptyImageWrap}>
                                <Image style={styles.emptyImage} source={require('../../img/smphoto.png')}></Image>
                            </TouchableOpacity>
                        ) : (
                            <ImageWithCloseButton
                                imageUri={selectedImage5}
                                imageIndex={5}
                                onClear={handleClearImage}
                                onSelect={() => {
                                    setIsshow(true);
                                    setImageKey(5);
                                }}
                            />
                        )}

                        {/* 图片6：带X按钮 */}
                        {(!selectedImage6) ? (
                            <TouchableOpacity onPress={() => {
                                setIsshow(true);
                                setImageKey(6);
                            }}
                                style={styles.emptyImageWrap}>
                                <Image style={styles.emptyImage} source={require('../../img/smphoto.png')}></Image>
                            </TouchableOpacity>
                        ) : (
                            <ImageWithCloseButton
                                imageUri={selectedImage6}
                                imageIndex={6}
                                onClear={handleClearImage}
                                onSelect={() => {
                                    setIsshow(true);
                                    setImageKey(6);
                                }}
                            />
                        )}
                    </View>

                    <Text style={{ margin: 14, fontSize: 16, color: 'red', marginRight: 0 }}>備註:作品上限6限圖片，如需更多上存更多圖片,請聯繫客服主任</Text>
                </View>

            </ScrollView>

            {isShow ? (
                <View style={{
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'absolute',
                    height: Dimensions.get('window').height - 250,
                    width: Dimensions.get('window').width,
                    zIndex: 10
                }}>
                    <View style={{ backgroundColor: '#ffffff', width: sliderWidth - 120, height: 235, alignItems: 'center', borderRadius: 10 }} >
                        <Text style={{ fontSize: 20, marginTop: 22, fontWeight: 'bold',color:'#010101' }}>上載相片</Text>
                        <Text style={{ marginTop: 8, fontSize: 16, marginBottom: 15,color:'#010101'  }}>請選擇上傳相片的方法</Text>
                        <View style={{ height: 1, width: 260, backgroundColor: '#b1b1b1' }}></View>
                        <TouchableOpacity style={{ height: 45, width: 260, alignItems: 'center', justifyContent: 'center' }} onPress={() => handleCameraLaunch(ImageKey)}><Text style={{ color: '#2196f3', fontSize: 16, }}  >相機</Text></TouchableOpacity>
                        <View style={{ height: 1, width: 260, backgroundColor: '#b1b1b1' }}></View>
                        <TouchableOpacity style={{ height: 45, width: 260, alignItems: 'center', justifyContent: 'center' }} onPress={() => openImagePicker(ImageKey)}><Text style={{ color: '#2196f3', fontSize: 16 }}>相冊</Text></TouchableOpacity>
                        <View style={{ height: 1, width: 260, backgroundColor: '#b1b1b1' }}></View>
                        <TouchableOpacity style={{ height: 50, width: 260, alignItems: 'center', justifyContent: 'center' }} onPress={() => setIsshow(false)}><Text style={{ color: '#2196f3', fontSize: 16 }}>取消</Text></TouchableOpacity>
                    </View>
                </View>
            ) : (<></>)
            }
            <View style={{
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
                marginBottom: 20
            }}>
                <TouchableOpacity onPress={() => confirm()} style={{ width: 200, height: 45, borderRadius: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1F0B71' }}>
                    <Text style={{ fontSize: 18, color: '#ffffff', fontWeight: 'bold' }}>確定更改</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

// 样式定义
const styles = StyleSheet.create({
    // 带关闭按钮的图片容器
    imageContainer: {
        width: sliderWidth / 2 - 20,
        height: 120,
        borderWidth: 1,
        borderColor: '#010101',
        position: 'relative'
    },
    // 图片区域
    imageWrap: {
        width: '100%',
        height: '100%'
    },
    image: {
        width: '100%',
        height: '100%'
    },
    // 右上角X按钮
    closeButton: {
        position: 'absolute',
        top: 5,
        right: 5,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 10
    },
    // 空图片样式（未选择时）
    emptyImageWrap: {
        width: sliderWidth / 2 - 20,
        height: 120,
        borderWidth: 1,
        borderColor: '#010101',
        alignItems: 'center',
        justifyContent: 'center'
    },
    emptyImage: {
        width: 80,
        height: 80
    }
});

export default UserWorksScreen;