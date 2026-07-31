import _axios from 'axios';
import * as qs from 'qs';
import {Platform} from 'react-native';
// import {serverHost, androidServerHost} from '@env';
// import {getUniqueId} from 'react-native-device-info';

const axios = baseURL => {
  serverHost = "https://helpingyou.top/"
  androidServerHost = "http://10.0.2.2:8080/"
  var host = '';
  Platform.OS === 'android' ? (host = androidServerHost) : (host = serverHost);
  if (serverHost == 'http://localhost:8080') {
    host = host + '/';
  }
  //host = 'http://localhost:8080/';
  host = 'https://helpingyou.top/';
  const instance = _axios.create({
    headers: {Authorization: ''},
    baseURL: baseURL || `${host}index.php/Home/`,
    timeout: 5000,
    transformRequest: [
      function (data) {
        data = qs.stringify(data);
        return data;
      },
    ],
  });
  return instance;
};

export {axios};
export default axios();
