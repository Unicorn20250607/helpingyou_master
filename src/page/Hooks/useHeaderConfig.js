// hooks/useHeaderConfig.js
import {useState, useEffect} from 'react';
import {Dimensions, StatusBar} from 'react-native';
import {useIsFocused} from '@react-navigation/native';

export default function useHeaderConfig() {
  const isFocused = useIsFocused(); // 监听页面是否活跃
  const [config, setConfig] = useState({
    screenWidth: Dimensions.get('window').width,
    statusBarHeight: StatusBar.currentHeight || 0,
    baseHeaderHeight: 120, // 基础高度（不含状态栏）
  });

  // 当页面聚焦（包括返回时）重新计算参数
  useEffect(() => {
    if (isFocused) {
      const screenWidth = Dimensions.get('window').width;
      const statusBarHeight = StatusBar.currentHeight || 0;
      setConfig({...config, screenWidth, statusBarHeight});
    }
  }, [isFocused]);

  // 计算总高度 = 基础高度 + 状态栏高度
  const totalHeaderHeight = config.baseHeaderHeight + config.statusBarHeight;

  return {
    ...config,
    totalHeaderHeight,
    // 统一的 Header 样式
    headerStyle: {
      backgroundColor: '#1F0B71',
      height: totalHeaderHeight,
      paddingTop: config.statusBarHeight, // 适配状态栏
      paddingBottom: 10,
      shadowColor: 'transparent', // 移除阴影避免断层
    },
    // 统一的标题容器样式
    headerTitleContainerStyle: {
      height: '100%', // 占满总高度
      alignItems: 'center',
      justifyContent: 'center',
    },
  };
}
