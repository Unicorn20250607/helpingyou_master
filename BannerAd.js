import React, { useState, useEffect, useRef } from 'react';
import { View, Image, Animated, StyleSheet, Dimensions, StatusBar } from 'react-native';

// 获取屏幕尺寸
const { width, height } = Dimensions.get('window');
// 获取状态栏高度
const statusBarHeight = StatusBar.currentHeight || 0;

const FullScreenBanner = ({
  imageSource,
  duration = 1500, // 显示时长，默认1.5秒
  onClose = () => { }
}) => {
  // 动画变量
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [isVisible, setIsVisible] = useState(true);

  // 显示动画
  useEffect(() => {
    // 淡入动画
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // 定时关闭
    const timer = setTimeout(() => {
      hideBanner();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  // 隐藏动画
  const hideBanner = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setIsVisible(false);
      onClose();
    });
  };

  if (!isVisible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          // 全屏尺寸：减去状态栏高度，避免内容被状态栏遮挡
          height: height ,
        }
      ]}
    >
      <Image
        source={require('./src/img/banner.png')}
        style={styles.image}
        resizeMode="cover" // 保持图片比例并铺满容器
        alt="全屏宣传图"
      />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    // top: statusBarHeight, // 从状态栏下方开始
    left: 0,
    right: 0,
    zIndex: 9999, // 确保在所有内容上方
    backgroundColor: '#000', // 背景色，防止图片加载前显示空白
  },
  image: {
    width: '100%',
    height: '100%',
  }
});

export default FullScreenBanner;
