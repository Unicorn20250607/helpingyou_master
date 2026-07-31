// App.js 极简版（关键修改）
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FeatherIcons from 'react-native-vector-icons/Feather';
import Icon from 'react-native-vector-icons/Ionicons';
import RootNavigator from './src/navigation/RootNavigator';
import { Provider } from 'react-redux';
// 仅导入 store，暂时移除 persistor
import { store } from './src/redux/store';
import { LogBox, View } from 'react-native';
import BannerAd from './BannerAd';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showBanner, setShowBanner] = useState(true);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBanner(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  LogBox.ignoreLogs(['Warning: ...']);

  return (
    <View style={{ flex: 1 }}>
      {showBanner && (
        <BannerAd
          imageSource={require('./src/img/banner.png')}
          duration={1500}
          height={120}
          onClose={() => {
            console.log('Banner已关闭');
            setShowBanner(false);
          }}
        />
      )}

      {!showBanner && (
        // 关键：仅保留 Provider，移除 PersistGate
        <Provider store={store}>
          <NavigationContainer>
            <RootNavigator />
          </NavigationContainer>
        </Provider>
      )}
    </View>
  );
};

export default App;