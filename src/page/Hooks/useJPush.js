// // hooks/useJPush.js（修复后版本）
// import {useEffect, useCallback} from 'react';
// import JPush from 'jpush-react-native';

// // 🌟 修复1：初始化防抖标记（避免多页面重复调用 init 导致 SDK 异常）
// let isJPushInited = false;

// const useJPush = pageName => {
//   // 🌟 修复2：用 useCallback 固定监听函数引用
//   // 问题根源：原代码每次渲染都会创建新的 listener 函数，移除时找不到旧引用，导致监听堆积冲突

//   JPush.init({
//     appKey: '10338d1e88c41a007b567769',
//     channel: 'default',
//     production: 1,
//     debug: false,
//   });

//   // JPush.pageEnterTo("HomePage") // 进入首页，当页面退出时请调用 JPush.pageLeave('HomePage')
//   this.inappMessageListener = result => {
//     console.log('inappMessageListener:' + JSON.stringify(result));
//     // alert(JSON.stringify(result))
//   };
//   JPush.addInappMessageListener(this.inappMessageListener);
//   // useJPush("HomePage");
// };

// export default useJPush;
