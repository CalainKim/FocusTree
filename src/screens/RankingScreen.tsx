import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import CustomButton from '../components/CustomButton';
import Card from '../components/Card';

// 임시 랭킹 데이터
const mockRankingData = [
  {
    id: '1',
    rank: 1,
    name: '김집중',
    focusTime: 480,
    plantLevel: 5,
    avatar: '👨‍💻',
    isFriend: true,
    isFocusing: true, // 현재 집중 중
  },
  {
    id: '2',
    rank: 2,
    name: '이성장',
    focusTime: 420,
    plantLevel: 4,
    avatar: '👩‍🎓',
    isFriend: false,
    isFocusing: false, // 집중 중 아님
  },
  {
    id: '3',
    rank: 3,
    name: '박열심',
    focusTime: 380,
    plantLevel: 4,
    avatar: '👨‍🏫',
    isFriend: true,
    isFocusing: true, // 현재 집중 중
  },
  {
    id: '4',
    rank: 4,
    name: '최꾸준',
    focusTime: 350,
    plantLevel: 3,
    avatar: '👩‍💼',
    isFriend: false,
    isFocusing: false, // 집중 중 아님
  },
  {
    id: '5',
    rank: 5,
    name: '정노력',
    focusTime: 320,
    plantLevel: 3,
    avatar: '👨‍🔬',
    isFriend: false,
    isFocusing: false, // 집중 중 아님
  },
];

// 임시 댓글 데이터
const mockComments = [
  { id: '1', user: '김집중', comment: '오늘도 화이팅! 💪', time: '2시간 전' },
  { id: '2', user: '이성장', comment: '집중력이 대단해요! 🌟', time: '1시간 전' },
  { id: '3', user: '박열심', comment: '함께 성장해요! 🌱', time: '30분 전' },
];

export const RankingScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState<'ranking' | 'friends' | 'social'>('ranking');
  const [commentText, setCommentText] = useState('');



  // 카카오톡 연동 핸들러
  const handleKakaoConnect = () => {
    Alert.alert(
      '카카오톡 연동',
      '카카오톡 계정과 연동하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '연동',
          onPress: () => {
            console.log('카카오톡 연동 시도');
            Alert.alert('알림', '카카오톡 연동 기능은 준비 중입니다.');
          },
        },
      ]
    );
  };

  // 댓글 작성 핸들러
  const handleAddComment = () => {
    if (commentText.trim()) {
      console.log('댓글 작성:', commentText);
      setCommentText('');
      Alert.alert('성공', '댓글이 작성되었습니다!');
    }
  };

  // 랭킹 아이템 렌더링
  const renderRankingItem = ({ item, index }: { item: any; index: number }) => (
    <Card variant="elevated" padding="medium" style={styles.rankingItem}>
      <View style={styles.rankingHeader}>
        <View style={styles.rankInfo}>
          <Text style={[styles.rankNumber, index < 3 && styles.topRank]}>
            {item.rank}
          </Text>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{item.name}</Text>
            <Text style={styles.userStats}>
              집중 {item.focusTime}분 • 레벨 {item.plantLevel}
            </Text>
          </View>
        </View>
        <View style={styles.rankingActions}>
          <Text style={[styles.focusStatus, item.isFocusing && styles.focusingStatus]}>
            {item.isFocusing ? '📚' : '💤'}
          </Text>
        </View>
      </View>
    </Card>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* 헤더 */}
      <View style={styles.header}>
        <Text style={styles.title}>🏆 랭킹</Text>
        <Text style={styles.subtitle}>친구들과 함께 집중력을 키워보세요!</Text>
      </View>

      {/* 탭 네비게이션 */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'ranking' && styles.activeTab]}
          onPress={() => setSelectedTab('ranking')}
        >
          <Text style={[styles.tabText, selectedTab === 'ranking' && styles.activeTabText]}>
            📊 주간 랭킹
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'friends' && styles.activeTab]}
          onPress={() => setSelectedTab('friends')}
        >
          <Text style={[styles.tabText, selectedTab === 'friends' && styles.activeTabText]}>
            👥 친구
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'social' && styles.activeTab]}
          onPress={() => setSelectedTab('social')}
        >
          <Text style={[styles.tabText, selectedTab === 'social' && styles.activeTabText]}>
            💬 소셜
          </Text>
        </TouchableOpacity>
      </View>

      {/* 랭킹 탭 */}
      {selectedTab === 'ranking' && (
                 <View style={styles.tabContent}>
                        <Text style={styles.rankingTitle}>전체 집중력 랭킹 🔥</Text>

          <FlatList
            data={mockRankingData}
            renderItem={renderRankingItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            style={styles.rankingList}
          />
        </View>
      )}

      {/* 친구 탭 */}
      {selectedTab === 'friends' && (
        <View style={styles.tabContent}>
          <Card variant="elevated" padding="large" style={styles.friendsSection}>
            <Text style={styles.sectionTitle}>친구 추가</Text>
                         <Text style={styles.sectionDescription}>
               소셜 연동으로 친구를 자동으로 추가하고 함께 성장해보세요!
             </Text>
            
            <CustomButton
              title="카카오톡 연동하기"
              onPress={handleKakaoConnect}
              variant="primary"
              size="large"
              icon="💬"
              style={styles.kakaoButton}
            />

            <View style={styles.friendsList}>
              <Text style={styles.friendsTitle}>내 친구 목록</Text>
              {mockRankingData.filter(item => item.isFriend).map((friend) => (
                <View key={friend.id} style={styles.friendItem}>
                  <View style={styles.friendInfo}>
                    <Text style={styles.friendName}>{friend.name}</Text>
                    <Text style={styles.friendStats}>
                      집중 {friend.focusTime}분 • 레벨 {friend.plantLevel}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </Card>
        </View>
      )}

      {/* 소셜 탭 */}
      {selectedTab === 'social' && (
        <View style={styles.tabContent}>
          <Card variant="elevated" padding="large" style={styles.socialSection}>
            <Text style={styles.sectionTitle}>오늘의 응원</Text>
            
            {/* 댓글 작성 */}
            <View style={styles.commentInput}>
              <TextInput
                style={styles.input}
                placeholder="응원 메시지를 남겨보세요..."
                value={commentText}
                onChangeText={setCommentText}
                multiline
              />
              <CustomButton
                title="작성"
                onPress={handleAddComment}
                variant="primary"
                size="small"
              />
            </View>

            {/* 댓글 목록 */}
            <View style={styles.commentsList}>
              <Text style={styles.commentsTitle}>최근 댓글</Text>
              {mockComments.map((comment) => (
                <View key={comment.id} style={styles.commentItem}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentUser}>{comment.user}</Text>
                    <Text style={styles.commentTime}>{comment.time}</Text>
                  </View>
                  <Text style={styles.commentText}>{comment.comment}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.xl,
    paddingTop: spacing.xxl * 2,
    backgroundColor: colors.primary.main,
    alignItems: 'center',
  },
  title: {
    ...typography.h2,
    color: colors.primary.contrast,
    marginBottom: spacing.sm,
    fontWeight: 'bold',
  },
  subtitle: {
    ...typography.body2,
    color: colors.primary.contrast,
    opacity: 0.9,
    textAlign: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    margin: spacing.lg,
    borderRadius: spacing.md,
    padding: spacing.xs,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: spacing.sm,
  },
  activeTab: {
    backgroundColor: colors.primary.main,
  },
  tabText: {
    ...typography.caption,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: colors.primary.contrast,
    fontWeight: '600',
  },
  tabContent: {
    paddingHorizontal: spacing.lg,
  },

  rankingTitle: {
    ...typography.h4,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.lg,
    marginTop: spacing.md,
  },

  rankingList: {
    marginBottom: spacing.xl,
  },
  rankingItem: {
    marginBottom: spacing.md,
  },
  rankingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rankInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rankNumber: {
    ...typography.h4,
    color: colors.text.secondary,
    marginRight: spacing.lg,
    minWidth: 30,
    textAlign: 'center',
  },
  topRank: {
    color: colors.accent.main,
    fontWeight: 'bold',
  },

  userInfo: {
    flex: 1,
  },
  userName: {
    ...typography.body2,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  userStats: {
    ...typography.caption,
    color: colors.text.secondary,
    fontSize: 12,
  },
  rankingActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },

  focusStatus: {
    fontSize: 24,
    opacity: 0.7,
  },
  focusingStatus: {
    opacity: 1,
    transform: [{ scale: 1.1 }],
  },
  friendsSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  sectionDescription: {
    ...typography.body2,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  kakaoButton: {
    backgroundColor: '#FEE500',
    borderColor: '#FEE500',
    marginBottom: spacing.xl,
  },
  friendsList: {
    marginTop: spacing.lg,
  },
  friendsTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.divider,
  },

  friendInfo: {
    flex: 1,
  },
  friendName: {
    ...typography.body2,
    color: colors.text.primary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  friendStats: {
    ...typography.caption,
    color: colors.text.secondary,
    fontSize: 12,
  },
  socialSection: {
    marginBottom: spacing.xl,
  },
  commentInput: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: spacing.sm,
    padding: spacing.sm,
    minHeight: 40,
    maxHeight: 80,
    ...typography.body1,
  },
  commentsList: {
    marginTop: spacing.lg,
  },
  commentsTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  commentItem: {
    paddingVertical: spacing.sm,
    borderBottomWidth: 0.5,
    borderBottomColor: colors.divider,
  },
  commentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  commentUser: {
    ...typography.body2,
    color: colors.primary.main,
    fontWeight: '600',
  },
  commentTime: {
    ...typography.caption,
    color: colors.text.hint,
  },
  commentText: {
    ...typography.body2,
    color: colors.text.primary,
    lineHeight: 18,
  },
});
