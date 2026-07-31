import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const WebSocketComponent = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef(null);

  useEffect(() => {
    ws.current = new WebSocket('wss://24hrpartyppl.com/ws/'); // 替换为你的 WebSocket 服务器地址

    ws.current.onopen = () => {
      console.log('Connected to WebSocket server');
      setIsConnected(true);
    };

    ws.current.onmessage = (e) => {
      console.log('Received message:', e.data);
      // setMessages((prevMessages) => [...prevMessages, e.data]);
    };

    ws.current.onerror = (e) => {
      console.error('WebSocket error:', e.message);
      setIsConnected(false);
    };

    ws.current.onclose = (e) => {
      console.log('Disconnected from WebSocket server', e.code, e.reason);
      setIsConnected(false);
    };

    return () => {
      // 组件卸载时关闭 WebSocket 连接
      if (ws.current) {
        ws.current.close();
      }
    };
  }, []);

  const sendMessage = () => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN && message) {
      ws.current.send(message);
      setMessage('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.statusText}>
        {isConnected ? '已连接' : '未连接'}
      </Text>
      <View style={styles.messagesContainer}>
        {messages.map((msg, index) => (
          <Text key={index} style={styles.messageText}>
            {msg}
          </Text>
        ))}
      </View>
      <TextInput
        style={styles.input}
        value={message}
        onChangeText={setMessage}
        placeholder="输入消息"
      />
      <Button
        title="发送"
        onPress={sendMessage}
        disabled={!isConnected || !message}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  statusText: {
    marginBottom: 10,
  },
  messagesContainer: {
    marginBottom: 10,
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    flex: 1,
  },
  messageText: {
    marginBottom: 5,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
});

export default WebSocketComponent;