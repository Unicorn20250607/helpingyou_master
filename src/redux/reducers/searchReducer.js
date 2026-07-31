// 基础搜索状态 reducer（空模板）
const initialState = {
  searchHistory: [], // 示例：搜索历史
  searchList: []     // 示例：搜索结果
};

export default function searchReducer(state = initialState, action) {
  switch (action.type) {
    // 后续可添加自定义 action 处理（如 SET_SEARCH_HISTORY）
    default:
      return state;
  }
}