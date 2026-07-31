// src/redux/store.js 极简版（必选）
import { createStore, combineReducers } from 'redux';

// 1. 极简空 reducer（无任何依赖）
const emptyReducer = (state = {}, action) => state;

// 2. 合并 reducer（仅用空 reducer）
const rootReducer = combineReducers({
  user: emptyReducer,
  search: emptyReducer
});

// 3. 不使用任何中间件（彻底解决 middleware 错误）
const store = createStore(rootReducer);

// 4. 命名导出（和 App.js 导入匹配）
export { store };
// 临时注释 persistor（先跳过持久化）
// export const persistor = { persist: () => {} };