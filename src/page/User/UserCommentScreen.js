import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  ActivityIndicator,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
  Alert,

} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import axios from '../../component/AxiosNet';
import { useIsFocused } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// 星級評分組件
const StarRating = ({ rating }) => {
  return (
    <View style={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((star, index) => (
        <MaterialCommunityIcons
          key={index}
          name={star <= rating ? 'star' : 'star-outline'}
          size={18}
          color={star <= rating ? 'red' : '#ccc'}
        />
      ))}
    </View>
  );
};

// 評論項組件
const CommentItem = ({ name, date, service, rating, content, images }) => {
  return (
    <View style={styles.commentItem}>
      <View style={styles.commentHeader}>
        <Text style={styles.nameText}>{name || '匿名用戶'}</Text>
        <Text style={styles.dateText}>{date || ''}</Text>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.serviceText}>{service || ''}</Text>
        <StarRating rating={rating || 0} />
      </View>
      <Text style={styles.contentText}>{content || '無評論內容'}</Text>

      {images && images.length > 0 && (
        <View style={styles.imagesContainer}>
          {images.map((img, idx) => (
            <Image
              key={idx}
              source={{ uri: img }}
              style={styles.image}
              resizeMode="cover"
              alt={`評論圖片 ${idx + 1}`}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const UserCommentScreen = ({ route, navigation }) => {
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const isFocused = useIsFocused();

  // 獲取評論數據
  const fetchComments = async () => {
    var master_user_id = await AsyncStorage.getItem('loginuid');
    try {
      setIsLoading(true);
      const response = await axios.get('apps/GetComment', {
        params: {
          master_user_id: master_user_id
        }
      });

      // 檢查返回數據是否為數組
      const rawData = response.data.data.comments;
      if (Array.isArray(rawData)) {
        // 格式化評論數據
        const formattedComments = rawData.map(comment => ({
          name: comment.name || '匿名用戶',
          date: comment.addDate ? `於${comment.addDate}發佈` : '',
          service: comment.service || '',
          rating: comment.singleAverage || 0,
          content: comment.desc || '無評論內容',
          images: comment.images || [
            comment.image1,
            comment.image2,
            comment.image3
          ].filter(Boolean)
        }));
        setComments(formattedComments);
        // setError(null);
      } else {
        console.warn('接口返回的數據不是數組', rawData);
        // setError('評論數據格式錯誤');
        setComments([]);
      }
    } catch (err) {
      // console.error('獲取評論失敗:', err);
      // setError('暫無評論，請稍後重試');
      setComments([]);
    } finally {
      setIsLoading(false);
    }
  };

  // 頁面聚焦或參數變化時重新加載
  useEffect(() => {
    fetchComments();
  }, [isFocused, route.params?.master_user_id]);

  // 加載狀態
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1F0B71" />
        <Text style={styles.loadingText}>加載評論中...</Text>
      </View>
    );
  }

  // 錯誤狀態
  // if (error) {
  //   return (
  //     <View style={styles.errorContainer}>
  //       <Text style={styles.errorText}>{error}</Text>
  //       <TouchableOpacity
  //         style={styles.retryButton}
  //         onPress={fetchComments}
  //       >
  //         <Text style={styles.retryText}>重試</Text>
  //       </TouchableOpacity>
  //     </View>
  //   );
  // }

  return (
    <SafeAreaView style={styles.container}>
      {/* 評論標題 */}
      {/* <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons 
            name="arrow-left" 
            size={24} 
            color="#FFFFFF" 
          />
        </TouchableOpacity>
        <Text style={styles.title}>用戶評論</Text>
      </View> */}

      {/* 評論列表 */}
      {comments.length === 0 ? (
        // <View style={styles.emptyContainer}>
        //   <Text style={styles.emptyText}>暫無評論</Text>
        // </View>
        <View>
          <View
            style={{
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              height: 500,
            }}>
            <Image
              style={{ width: 200, height: 200 }}
              source={require('../../img/rohibit.png')}></Image>
            <Text style={{ fontSize: 28, marginTop: 20 }}>暫未有評論紀錄</Text>
            {/* <Text style={{ fontSize: 22, marginTop: 10 }}>
        立即使用Helping師傅體驗專業服務
      </Text> */}
          </View>
        </View>

      ) : (
        <FlatList
          data={comments}
          keyExtractor={(item, index) => `comment-${index}`}
          renderItem={({ item }) => <CommentItem {...item} />}
          contentContainerStyle={styles.commentsList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F0B71',
    padding: 16,
  },
  backButton: {
    marginRight: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  commentsList: {
    padding: 16,
  },
  commentItem: {
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#002B5B',
  },
  dateText: {
    fontSize: 14,
    color: '#808080',
  },
  serviceText: {
    color: 'red',
    marginBottom: 8,
    marginRight: 8,
  },
  starContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  contentText: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 12,
    color: '#333333',
  },
  imagesContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 10,
    color: '#666666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#FF3B30',
    marginBottom: 20,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#1F0B71',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#808080',
    fontSize: 16,
  },
});

export default UserCommentScreen;
