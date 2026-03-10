import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '../components/shared/ui';
import { useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';

const SettingsScreen = () => {
  const { homeName, memberCount, inviteCode, members } = useAppStore();
  const [showWeeklyEvaluationModal, setShowWeeklyEvaluationModal] = useState(false);
  const [selectedSatisfaction, setSelectedSatisfaction] = useState<'good' | 'neutral' | 'bad' | null>(null);
  const [evaluationCompleted, setEvaluationCompleted] = useState(false);

  const handleSubmitEvaluation = () => {
    if (selectedSatisfaction) {
      setEvaluationCompleted(true);
      setTimeout(() => {
        setShowWeeklyEvaluationModal(false);
        setEvaluationCompleted(false);
        setSelectedSatisfaction(null);
      }, 2000);
    }
  };

  const memberStats = members.map((member) => ({
    id: member.id,
    name: member.name,
    completeRate: Math.floor(Math.random() * 40) + 60,
  }));

  const groups = [
    {
      title: '우리집 관리',
      items: [
        { icon: 'home', label: '집 정보 수정', subtitle: homeName, color: colors.lavender },
        { icon: 'users', label: '구성원 관리', subtitle: `${memberCount}명`, color: colors.mint },
        { icon: 'share-2', label: '초대 코드 공유', subtitle: inviteCode, color: colors.peach },
      ],
    },
    {
      title: '통계 & 평가',
      items: [{ icon: 'bar-chart-2', label: '주간 평가', subtitle: '이번주 참여도 확인', color: colors.blue, onPress: () => setShowWeeklyEvaluationModal(true) }],
    },
    {
      title: '앱 설정',
      items: [{ icon: 'bell', label: '알림 설정', subtitle: '푸시 알림과 업데이트', color: colors.yellow }],
    },
  ];

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={styles.title}>설정</Text>
        <Text style={styles.subtitle}>내 정보와 우리집을 관리하세요</Text>
      </View>

      <Card style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarLabel}>M</Text>
        </View>
        <View style={styles.profileBody}>
          <Text style={styles.profileName}>문성원</Text>
          <Text style={styles.profileEmail}>mswon@example.com</Text>
        </View>
        <Feather name="chevron-right" size={20} color={colors.text.muted} />
      </Card>

      <View style={styles.groups}>
        {groups.map((group) => (
          <View key={group.title}>
            <Text style={styles.groupTitle}>{group.title}</Text>
            <Card style={styles.groupCard}>
              {group.items.map((item, index) => (
                <Pressable
                  key={item.label}
                  style={[styles.groupItem, index !== group.items.length - 1 && styles.groupItemBorder]}
                  onPress={'onPress' in item ? item.onPress : undefined}
                >
                  <View style={[styles.groupIcon, { backgroundColor: item.color }]}>
                    <Feather name={item.icon as any} size={18} color={colors.white} />
                  </View>
                  <View style={styles.groupBody}>
                    <Text style={styles.groupItemTitle}>{item.label}</Text>
                    <Text style={styles.groupItemSubtitle}>{item.subtitle}</Text>
                  </View>
                  <Feather name="chevron-right" size={18} color={colors.text.muted} />
                </Pressable>
              ))}
            </Card>
          </View>
        ))}
      </View>

      <Pressable style={styles.logoutButton}>
        <Feather name="log-out" size={18} color="#d05c5c" />
        <Text style={styles.logoutLabel}>로그아웃</Text>
      </Pressable>

      {/* 주간평가 모달 */}
      <Modal visible={showWeeklyEvaluationModal} transparent animationType="fade" onRequestClose={() => !evaluationCompleted && setShowWeeklyEvaluationModal(false)}>
        <Pressable style={styles.modalOverlay} onPress={() => !evaluationCompleted && setShowWeeklyEvaluationModal(false)}>
          <Pressable style={styles.weeklyEvalModalCard} onPress={() => {}}>
            {!evaluationCompleted ? (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.evaluationTitle}>주간평가</Text>
                  <Pressable onPress={() => setShowWeeklyEvaluationModal(false)}>
                    <Feather name="x" size={24} color={colors.text.primary} />
                  </Pressable>
                </View>

                <Text style={styles.evaluationSubtitle}>지난주 우리집은 어땠어요?</Text>

                <Card style={styles.statsCard}>
                  <Text style={styles.statsTitle}>구성원별 완료도</Text>
                  <View style={styles.statsList}>
                    {memberStats.map((stat) => (
                      <View key={stat.id} style={styles.statItem}>
                        <View style={styles.statLabel}>
                          <Text style={styles.statName}>{stat.name}</Text>
                          <Text style={styles.statPercentage}>{stat.completeRate}%</Text>
                        </View>
                        <View style={styles.progressBarBg}>
                          <View style={[styles.progressBar, { width: `${stat.completeRate}%` }]} />
                        </View>
                      </View>
                    ))}
                  </View>
                </Card>

                <View style={styles.satisfactionSection}>
                  <Text style={styles.satisfactionTitle}>만족도</Text>
                  <View style={styles.satisfactionButtons}>
                    <Pressable
                      style={[styles.satisfactionButton, styles.goodButton, selectedSatisfaction === 'good' && styles.satisfactionButtonActive]}
                      onPress={() => setSelectedSatisfaction('good')}
                    >
                      <Text style={styles.satisfactionEmoji}>😊</Text>
                      <Text style={[styles.satisfactionLabel, selectedSatisfaction === 'good' && styles.satisfactionLabelActive]}>
                        만족
                      </Text>
                    </Pressable>

                    <Pressable
                      style={[styles.satisfactionButton, styles.neutralButton, selectedSatisfaction === 'neutral' && styles.satisfactionButtonActive]}
                      onPress={() => setSelectedSatisfaction('neutral')}
                    >
                      <Text style={styles.satisfactionEmoji}>😐</Text>
                      <Text style={[styles.satisfactionLabel, selectedSatisfaction === 'neutral' && styles.satisfactionLabelActive]}>
                        중간
                      </Text>
                    </Pressable>

                    <Pressable
                      style={[styles.satisfactionButton, styles.badButton, selectedSatisfaction === 'bad' && styles.satisfactionButtonActive]}
                      onPress={() => setSelectedSatisfaction('bad')}
                    >
                      <Text style={styles.satisfactionEmoji}>😢</Text>
                      <Text style={[styles.satisfactionLabel, selectedSatisfaction === 'bad' && styles.satisfactionLabelActive]}>
                        불만족
                      </Text>
                    </Pressable>
                  </View>
                </View>

                <Pressable
                  style={[styles.submitButton, !selectedSatisfaction && styles.submitButtonDisabled]}
                  onPress={handleSubmitEvaluation}
                  disabled={!selectedSatisfaction}
                >
                  <Text style={styles.submitButtonText}>평가 제출</Text>
                </Pressable>
              </>
            ) : (
              <View style={styles.completedContainer}>
                <Text style={styles.completedEmoji}>✨</Text>
                <Text style={styles.completedTitle}>평가 완료되었습니다!</Text>
                <Text style={styles.completedText}>이번주 평가를 소중히 기록하겠습니다</Text>
              </View>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 20,
    backgroundColor: colors.white,
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text.primary,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: colors.text.secondary,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginBottom: 22,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  avatarLabel: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.white,
  },
  profileBody: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  profileEmail: {
    marginTop: 4,
    fontSize: 13,
    color: colors.text.secondary,
  },
  groups: {
    gap: 18,
  },
  groupTitle: {
    marginBottom: 10,
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.secondary,
  },
  groupCard: {
    paddingVertical: 6,
    paddingHorizontal: 0,
  },
  groupItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 12,
  },
  groupItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#f4ede4',
  },
  groupIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  groupBody: {
    flex: 1,
  },
  groupItemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  groupItemSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: colors.text.secondary,
  },
  logoutButton: {
    marginTop: 20,
    minHeight: 54,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  logoutLabel: {
    color: '#d05c5c',
    fontSize: 15,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  weeklyEvalModalCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  evaluationTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text.primary,
  },
  evaluationSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 16,
  },
  statsCard: {
    marginBottom: 20,
  },
  statsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 16,
  },
  statsList: {
    gap: 14,
  },
  statItem: {
    gap: 8,
  },
  statLabel: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.primary,
  },
  statPercentage: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.primary,
  },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    backgroundColor: '#e8e8e8',
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  satisfactionSection: {
    marginBottom: 20,
  },
  satisfactionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 12,
  },
  satisfactionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  satisfactionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#e0e0e0',
    backgroundColor: '#f8f8f8',
  },
  satisfactionButtonActive: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  goodButton: {},
  neutralButton: {},
  badButton: {},
  satisfactionEmoji: {
    fontSize: 28,
    marginBottom: 4,
  },
  satisfactionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  satisfactionLabelActive: {
    color: colors.primary,
  },
  submitButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: '#d0d0d0',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
  completedContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  completedEmoji: {
    fontSize: 56,
    marginBottom: 16,
  },
  completedTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text.primary,
    marginBottom: 8,
  },
  completedText: {
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
  },
});

export default SettingsScreen;
