// 基础用户状态 reducer（空模板，后续可补充逻辑）
const initialState = {
    userInfo: null, // 示例：用户信息
    isLogin: false  // 示例：登录状态
  };
  
  // 必须是纯函数，默认返回 state
  export default function userReducer(state = initialState, action) {
    switch (action.type) {
      // 后续可添加自定义 action 处理（如 SET_USER_INFO）
      default:
        return state;
    }
  }