/* eslint-disable prettier/prettier */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  ActivityIndicator,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Keyboard,
  Platform,
  Image,
  Pressable,
  Modal,
  Dimensions
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import axios from '../../component/AxiosNet';
import DeviceInfo from 'react-native-device-info';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import JPush from 'jpush-react-native';
// 引入图片选择库（相机/相册）
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

// 屏幕宽度：用于图片全屏预览
const { width: screenWidth } = Dimensions.get('window');

// -------------------------- 工具函數 --------------------------
const formatDateTime = () => {
  const date = new Date();
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-') + ' ' + [
    String(date.getHours()).padStart(2, '0'),
    String(date.getMinutes()).padStart(2, '0'),
    String(date.getSeconds()).padStart(2, '0'),
  ].join(':');
};

const safeJsonParse = (jsonStr) => {
  try {
    return jsonStr ? JSON.parse(jsonStr) : null;
  } catch (error) {
    console.error('JSON解析失敗：', error, '原始數據：', jsonStr);
    return null;
  }
};

// -------------------------- 消息列表組件 - 改造支持图片消息 --------------------------
const MessageList = React.memo(({ messages, currentReceiver }) => {
  const [currentDeviceId, setCurrentDeviceId] = useState('');
  // 图片全屏预览状态
  const [previewModal, setPreviewModal] = useState(false);
  const [previewImgUrl, setPreviewImgUrl] = useState('');

  useEffect(() => {
    const getDeviceId = async () => {
      try {
        const uniqueId = await DeviceInfo.getUniqueId();
        setCurrentDeviceId(uniqueId);
      } catch (error) {
        console.error('获取设备 ID 失败：', error);
        setCurrentDeviceId('');
      }
    };
    getDeviceId();
  }, []);

  const renderMessage = (item, index) => {
    const isSelfMessage = item.senderId === currentDeviceId;
    const isOtherMessage = item.name === currentReceiver;
    // 判断是否为图片消息
    const isImageMsg = item.isImage && item.imageUrl;

    return (
      <View
        key={`msg-${index}-${item.timestamp}-${item.senderId}`}
        style={[
          styles.messageItem,
          isSelfMessage ? styles.selfMessage :
            isOtherMessage ? styles.otherMessage : styles.unknownMessage
        ]}
      >
        {!isSelfMessage && (
          <Text style={styles.messageSenderName}>
            {item.name || '未知用戶'}
          </Text>
        )}
        {/* 图片消息渲染 */}
        {isImageMsg ? (
          <Pressable
            style={styles.messageImageBox}
            onPress={() => {
              setPreviewImgUrl(item.imageUrl);
              setPreviewModal(true);
            }}
          >
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.messageImage}
              resizeMode="cover"
            />
          </Pressable>
        ) : (
          // 文字消息渲染（原有逻辑）
          <Text style={styles.messageContent}>{item.message}</Text>
        )}
        <Text style={styles.messageTime}>{item.timestamp}</Text>
      </View>
    );
  };

  // 图片全屏预览弹窗（点击空白处关闭）
  if (previewModal) {
    return (
      <>
        {messages.map(renderMessage)}
        <Modal visible={previewModal} transparent={true} animationType="fade">
          <Pressable style={styles.imgPreviewContainer} onPress={() => setPreviewModal(false)}>
            <Image
              source={{ uri: previewImgUrl }}
              style={styles.imgPreview}
              resizeMode="contain"
            />
          </Pressable>
        </Modal>
      </>
    );
  }

  if (messages.length === 0) {
    return (
      <View style={styles.emptyMessageContainer}>
        <Text style={styles.emptyMessageText}>暫無聊天記錄，開始對話吧～</Text>
      </View>
    );
  }

  return <View style={styles.messageListContainer}>{messages.map(renderMessage)}</View>;
});

// -------------------------- 主聊天室組件 --------------------------
const SearchChatScreen = ({ route, navigation }) => {
  JPush.init({ "appKey": "10338d1e88c41a007b567769", "channel": "dev", "production": 1 });
  JPush.clearAllNotifications();
  JPush.setBadge({ "badge": 0, "appBadge": 0 })
  // 路由參數處理
  const routeParamsRef = useRef(route.params?.params || {});
  const {
    item_name: receiverName = '未知對方',
    out_trade_no = '',
    room_id = '',
    master_user_id = '',
  } = routeParamsRef.current;

  // 狀態管理 - 新增图片相关状态
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isWsConnecting, setIsWsConnecting] = useState(false);
  const [isSending, setIsSending] = useState(false);
  // 图片专属状态
  const [selectedImage, setSelectedImage] = useState(null); // 本地选图URI（预览用）
  const [isUploadingImg, setIsUploadingImg] = useState(false); // 图片上传中标记

  // 引用存儲（原有）
  const wsInstanceRef = useRef(null);
  const reconnectTimerRef = useRef(null);
  const currentDeviceIdRef = useRef('');
  const scrollViewRef = useRef(null);
  const isFocused = useIsFocused();
  const initializedRef = useRef(false);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false); // 键盘弹出标记（原有）

  // 获取设备ID（原有逻辑）
  useEffect(() => {
    const getDeviceId = async () => {
      try {
        const uniqueId = await DeviceInfo.getUniqueId();
        currentDeviceIdRef.current = uniqueId;
      } catch (error) {
        console.error('获取设备 ID 失败：', error);
        currentDeviceIdRef.current = '';
      }
    };
    getDeviceId();
  }, []);

  // Android键盘监听（原有逻辑，未修改）
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardOpen(true));
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardOpen(false));
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  // -------------------------- 图片核心方法（相机/相册/上传） --------------------------
  // 处理相机/相册选图结果（兼容iOS/Android URI）
  const handleImageResponse = (response) => {
    if (response.didCancel) return;
    if (response.error) {
      console.log('图片选择错误：', response.error);
      Alert.alert('錯誤', '選擇/拍攝圖片失敗，請重試');
      return;
    }
    // 兼容新版/旧版image-picker返回格式
    const imageUri = response.uri || response.assets?.[0]?.uri;
    if (imageUri) setSelectedImage(imageUri);
  };

  // 打开相机拍摄
  const openCamera = () => {
    const options = { mediaType: 'photo', quality: 0.8, maxWidth: 2000, maxHeight: 2000 };
    launchCamera(options, handleImageResponse);
  };

  // 打开相册选择
  const openImageLibrary = () => {
    const options = { mediaType: 'photo', quality: 0.8, maxWidth: 2000, maxHeight: 2000 };
    launchImageLibrary(options, handleImageResponse);
  };

  // 图片上传到服务端，返回线上图片地址
  const uploadImage = async (imageUri) => {
    try {
      setIsUploadingImg(true);
      let uploadUri = imageUri;
      // iOS需移除file://前缀，Android保留原格式
      if (Platform.OS === 'ios' && uploadUri.startsWith('file://')) {
        uploadUri = uploadUri.replace('file://', '');
      }
      // 构建FormData表单（通用上传格式）
      const formData = new FormData();
      formData.append('file', {
        uri: uploadUri,
        name: `chat_${Date.now()}.png`,
        type: 'image/png'
      });
      // 上传请求（可替换为你的专属上传接口）
      const res = await fetch('https://helpingyou.top/upload.php', {
        method: 'POST',
        headers: { 'Content-Type': 'multipart/form-data' },
        body: formData
      });
      const resData = await res.json();
      // 上传成功返回完整线上地址（根据你的接口返回格式调整）
      if (resData.status === 1 && resData.imageuri) {
        return `https://helpingyou.top/${resData.imageuri}`;
      } else {
        Alert.alert('上傳失敗', resData.msg || '圖片上傳伺服器失敗');
        return null;
      }
    } catch (e) {
      console.error('图片上传异常：', e);
      Alert.alert('上傳失敗', '網絡異常，請檢查網絡後重試');
      return null;
    } finally {
      setIsUploadingImg(false);
    }
  };

  // -------------------------- WebSocket 處理 - 改造支持图片消息 --------------------------
  const initWebSocket = useCallback(() => {
    if (wsInstanceRef.current) return;
    if (!receiverName || !room_id) return;

    setIsWsConnecting(true);

    try {
      const newWs = new WebSocket('wss://helpingyou.top/ws/');
      wsInstanceRef.current = newWs;

      newWs.onopen = () => {
        console.log('WebSocket連接成功');
        setIsWsConnecting(false);
        const loginData = JSON.stringify({
          type: 'login',
          client_name: currentDeviceIdRef.current,
          client_id: currentDeviceIdRef.current,
          room_id: Number(room_id)
        });
        newWs.send(loginData);
      };

      // 改造onmessage：兼容文字/图片消息接收
      newWs.onmessage = (e) => {
        const messageData = safeJsonParse(e.data);
        // 兼容content(文字)/imageUrl(图片)字段
        if (!messageData?.from_client_name && !messageData?.content && !messageData?.imageUrl) return;
        if (messageData.from_client_name === currentDeviceIdRef.current) return;
        
        const newMessage = {
          name: receiverName,
          message: messageData.content || '',
          imageUrl: messageData.imageUrl || '',
          isImage: !!messageData.imageUrl,
          timestamp: formatDateTime(),
          senderId: messageData.from_client_id || 'unknown'
        };
        setMessages(prev => [...prev, newMessage]);
      };

      newWs.onclose = (event) => {
        console.log(`WebSocket關閉（代碼：${event.code}），準備重連`);
        wsInstanceRef.current = null;
        setIsWsConnecting(false);
        if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
        if (isFocused) reconnectTimerRef.current = setTimeout(() => initWebSocket(), 3000);
      };

      newWs.onerror = (error) => {
        console.error('WebSocket錯誤：', error);
        setIsWsConnecting(false);
      };

    } catch (error) {
      console.error('WebSocket初始化失敗：', error);
      setIsWsConnecting(false);
    }
  }, [receiverName, room_id, isFocused]);

  // -------------------------- 數據請求 - 改造支持图片历史记录 --------------------------
  const fetchChatHistory = useCallback(async () => {
    try {
      if (!out_trade_no) return [];
      await axios.post('Apps/Chatread', { out_trade_no: out_trade_no, type: 0 });

      const response = await axios.get('Apps/ChatRecord', {
        params: { out_trade_no, customer_user_id: currentDeviceIdRef.current, master_user_id, type: 0 },
        timeout: 10000
      });

      const historyData = safeJsonParse(JSON.stringify(response.data?.data)) || [];
      // 改造映射：添加图片相关字段
      return historyData.map(item => ({
        name: item.name || '未知用戶',
        message: item.content || '',
        imageUrl: item.imageUrl || '',
        isImage: !!item.isImage,
        timestamp: item.time || formatDateTime(),
        senderId: item.type === '1' ? currentDeviceIdRef.current : 'other'
      }));

    } catch (error) {
      console.error('獲取聊天歷史失敗：', error);
      return [];
    }
  }, [out_trade_no]);

  // 改造saveChatRecord：支持图片消息保存
  const saveChatRecord = useCallback(async (content, isImage = false) => {
    try {
      if (!currentDeviceIdRef.current || !out_trade_no || !room_id) return false;
      await axios.post('Apps/SaveChatRecord', {
        customer_user_id: currentDeviceIdRef.current,
        master_user_id,
        out_trade_no,
        content, // 图片存线上地址，文字存内容
        type: 1,
        room_id: Number(room_id),
        isImage: isImage ? 1 : 0 // 标记是否为图片消息
      }, { timeout: 10000 });
      return true;
    } catch (error) {
      console.error('保存聊天記錄失敗：', error);
      return false;
    }
  }, [out_trade_no, room_id]);

  // -------------------------- 消息發送 - 改造兼容文字/图片 --------------------------
  const handleSendMessage = useCallback(async () => {
    // 禁用场景：发送中/上传中/无内容无图片/WS未连接
    if (isSending || isUploadingImg || (!inputValue.trim() && !selectedImage)) return;
    if (!wsInstanceRef.current || wsInstanceRef.current.readyState !== WebSocket.OPEN) {
      Alert.alert('發送失敗', '網絡未連接，請等待重連');
      return;
    }

    try {
      setIsSending(true);

      // 1. 发送图片消息（优先处理）
      if (selectedImage) {
        const imgOnlineUrl = await uploadImage(selectedImage);
        if (!imgOnlineUrl) { setIsSending(false); return; }
        // WebSocket发送图片消息（带imageUrl字段）
        const imgMsgData = JSON.stringify({
          type: 'say',
          to_client_id: 'all',
          content: '',
          imageUrl: imgOnlineUrl,
          from_client_id: currentDeviceIdRef.current,
          from_client_name: currentDeviceIdRef.current,
          room_id: Number(room_id)
        });
        wsInstanceRef.current.send(imgMsgData);
        // 保存图片消息到服务端
        await saveChatRecord(imgOnlineUrl, true);
        // 本地添加图片消息
        setMessages(prev => [...prev, {
          name: '我', imageUrl: imgOnlineUrl, isImage: true,
          timestamp: formatDateTime(), senderId: currentDeviceIdRef.current
        }]);
        setSelectedImage(null); // 清空选中的图片
      } 
      // 2. 发送文字消息（原有逻辑，无修改）
      else {
        const trimmedMessage = inputValue.trim();
        const messageData = JSON.stringify({
          type: 'say',
          to_client_id: 'all',
          content: trimmedMessage,
          from_client_id: currentDeviceIdRef.current,
          from_client_name: currentDeviceIdRef.current,
          room_id: Number(room_id)
        });
        wsInstanceRef.current.send(messageData);
        await saveChatRecord(trimmedMessage);
        setMessages(prev => [...prev, {
          name: '我', message: trimmedMessage,
          timestamp: formatDateTime(), senderId: currentDeviceIdRef.current
        }]);
        setInputValue(''); // 清空输入框
      }

    } catch (error) {
      console.error('發送消息失敗：', error);
      Alert.alert('發送失敗', '消息發送出錯，請重試');
    } finally {
      setIsSending(false);
    }
  }, [inputValue, isSending, isUploadingImg, selectedImage, saveChatRecord, room_id]);

  // -------------------------- 生命周期（原有逻辑，仅新增图片状态清理） --------------------------
  useEffect(() => {
    if (isFocused && !initializedRef.current) {
      initializedRef.current = true;
      const init = async () => {
        const historyMessages = await fetchChatHistory();
        setMessages(historyMessages);
        initWebSocket();
        setIsLoading(false);
      };
      init();
    }

    return () => {
      if (!isFocused) {
        initializedRef.current = false;
        if (wsInstanceRef.current) wsInstanceRef.current.close(1000, '頁面失焦');
        if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
        setIsSending(false);
        setIsUploadingImg(false); // 清理图片上传状态
        setSelectedImage(null); // 清理选中的图片
      }
    };
  }, [isFocused, fetchChatHistory, initWebSocket]);

  // 消息变化自动滚动到底部（原有逻辑）
  useEffect(() => {
    if (scrollViewRef.current && messages.length > 0) {
      const timer = setTimeout(() => scrollViewRef.current.scrollToEnd({ animated: true }), 100);
      return () => clearTimeout(timer);
    }
  }, [messages.length]);

  // -------------------------- 渲染 --------------------------
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator color="#009b88" size="large" />
        <Text style={styles.loadingText}>加載聊天記錄中...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 20}
      style={styles.container}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      {/* 头部（原有逻辑，无修改） */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.pop()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>與 {receiverName} 聊天</Text>
        <View style={styles.wsStatusContainer}>
          <View style={[
            styles.wsStatusDot,
            wsInstanceRef.current?.readyState === WebSocket.OPEN ? styles.wsConnected :
              isWsConnecting ? styles.wsConnecting : styles.wsDisconnected
          ]} />
          <Text style={styles.wsStatusText}>
            {wsInstanceRef.current?.readyState === WebSocket.OPEN ? '在線' :
              isWsConnecting ? '連接中' : '離線'}
          </Text>
        </View>
      </View>

      <SafeAreaView style={styles.mainContent}>
        {/* 消息列表（原有逻辑，内部已改造支持图片） */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.chatScrollView}
          contentContainerStyle={styles.chatContentContainer}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={true}
        >
          <MessageList messages={messages} currentReceiver={receiverName} />
        </ScrollView>

        {/* 新增：选中图片的预览区域（可删除） */}
        {selectedImage && (
          <View style={styles.selectedImgPreview}>
            <Image source={{ uri: selectedImage }} style={styles.previewImg} resizeMode="cover" />
            <TouchableOpacity
              style={styles.delImgBtn}
              onPress={() => setSelectedImage(null)}
              disabled={isSending || isUploadingImg}
            >
              <MaterialIcons name="close" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        )}

        {/* 输入框区域 - 改造：新增相机/相册按钮，保留原有Android键盘适配 */}
        <View style={styles.inputContainer}>
          
          {/* 输入框（保留原有Android键盘marginBottom适配） */}
          <TextInput
            style={[
              styles.inputBox,
              Platform.OS === 'android' && isKeyboardOpen ? { marginBottom: 100 } : {}
            ]}
            value={inputValue}
            onChangeText={setInputValue}
            placeholder="請輸入信息..."
            placeholderTextColor="#999"
            multiline={true}
            maxHeight={100}
            returnKeyType="send"
            onSubmitEditing={handleSendMessage}
            blurOnSubmit={false}
            textAlignVertical="top"
            editable={!isSending && !isUploadingImg}
          />
          {/* 发送按钮（改造禁用逻辑，兼容文字/图片） */}
          {/* 相机按钮 */}
          <TouchableOpacity
            style={styles.cameraButton}
            onPress={openCamera}
            disabled={isSending || isUploadingImg || isWsConnecting}
          >
            <MaterialIcons name="camera-alt" size={24} color="#009b88" />
          </TouchableOpacity>
          {/* 相册按钮 */}
          <TouchableOpacity
            style={styles.albumButton}
            onPress={openImageLibrary}
            disabled={isSending || isUploadingImg || isWsConnecting}
          >
            <MaterialIcons name="photo-library" size={24} color="#009b88" />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.sendButton,
              ((!inputValue.trim() && !selectedImage) || isWsConnecting || isSending || isUploadingImg) && styles.sendButtonDisabled,
              Platform.OS === 'android' && isKeyboardOpen ? { marginBottom: 100 } : {}
            ]}
            onPress={handleSendMessage}
            disabled={(!inputValue.trim() && !selectedImage) || isWsConnecting || isSending || isUploadingImg}
          >
            {(isSending || isUploadingImg) ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <MaterialIcons name="send" size={24} color="#fff" />
            )}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

// -------------------------- 樣式定義 - 新增图片相关样式，保留原有所有样式 --------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    height: 120,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    elevation: 2,
    zIndex: 10,
  },
  backButton: { width: 40, height: 40, marginTop:20, justifyContent: 'center', alignItems: 'center' },
  headerTitle: { flex: 1, fontSize: 18, marginTop:20, fontWeight: '500', color: '#333', textAlign: 'center' },
  wsStatusContainer: { flexDirection: 'row', alignItems: 'center', width: 60 },
  wsStatusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 4 },
  wsConnected: { backgroundColor: '#4cd964' },
  wsConnecting: { backgroundColor: '#ffcc00' },
  wsDisconnected: { backgroundColor: '#ff3b30' },
  wsStatusText: { fontSize: 12, color: '#666' },
  mainContent: { flex: 1, flexDirection: 'column' },
  chatScrollView: { flex: 1, paddingHorizontal: 16 },
  chatContentContainer: { paddingVertical: 16 },
  messageListContainer: { gap: 16 },
  messageItem: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 12,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  selfMessage: { alignSelf: 'flex-end', backgroundColor: '#95ec69', margin: 5, marginLeft: 'auto' },
  otherMessage: { alignSelf: 'flex-start', backgroundColor: '#ffffff', margin: 5, marginRight: 'auto' },
  unknownMessage: { alignSelf: 'flex-start', backgroundColor: '#e0e0e0', margin: 5, marginRight: 'auto' },
  messageSenderName: { fontSize: 12, fontWeight: '600', color: '#666', marginBottom: 4 },
  messageContent: { fontSize: 16, color: '#000', marginBottom: 6 },
  messageTime: { fontSize: 10, color: '#888', alignSelf: 'flex-end' },
  emptyMessageContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyMessageText: { fontSize: 16, color: '#999', textAlign: 'center' },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
  },
  inputBox: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 22,
    backgroundColor: '#f9f9f9',
    color: '#010101',
    fontSize: 16,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#009b88',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  sendButtonDisabled: { backgroundColor: '#ccc' },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  loadingText: { marginTop: 16, fontSize: 16, color: '#666' },

  // -------------------------- 新增：图片相关样式 --------------------------
  // 相机/相册按钮
  cameraButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', marginRight: 4 },
  albumButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  // 选中图片预览
  selectedImgPreview: {
    width: 100,
    height: 100,
    margin: 8,
    borderRadius: 8,
    alignSelf: 'flex-end',
    overflow: 'hidden',
    position: 'relative',
  },
  previewImg: { width: '100%', height: '100%' },
  delImgBtn: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff3b30',
    justifyContent: 'center',
    alignItems: 'center',
  },
  // 聊天中的图片样式
  messageImageBox: { width: 150, height: 150, borderRadius: 8, marginBottom: 6, overflow: 'hidden' },
  messageImage: { width: '100%', height: '100%' },
  // 图片全屏预览
  imgPreviewContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  imgPreview: { width: screenWidth - 40, height: screenWidth - 40 },
});

export default SearchChatScreen;