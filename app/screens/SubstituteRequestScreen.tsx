import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Header, PrimaryButton, Screen } from '../components/shared/ui';
import { addSubstituteRequest, useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';

const reasons = ['개인 일정', '컨디션 문제', '업무/학업', '기타'];

const methods = [
  {
    id: 'substitute',
    title: '대타 요청',
    description: '다른 구성원에게 대신 해달라고 요청해요',
    icon: 'user-check',
    tone: colors.primary,
    bg: '#fff5f7',
  },
  {
    id: 'reschedule',
    title: '날짜 조정',
    description: '남은 일정 범위로 변경해요',
    icon: 'calendar',
    tone: '#c9d3e8',
    bg: '#f7f8fc',
  },
] as const;

const SubstituteRequestScreen = ({ navigation }: { navigation: any }) => {
  const { chores } = useAppStore();
  const [selectedChore, setSelectedChore] = useState(chores[0]?.title ?? '설거지');
  const [reason, setReason] = useState('');
  const [method, setMethod] = useState<(typeof methods)[number]['id']>('substitute');

  return (
    <Screen scroll>
      <Header title="대타 신청" onBack={() => navigation.goBack()} />

      <View style={styles.infoCard}>
        <View style={styles.infoIcon}>
          <Feather name="alert-circle" size={16} color={colors.primary} />
        </View>
        <View style={styles.infoBody}>
          <Text style={styles.infoTitle}>대타 기능이란?</Text>
          <Text style={styles.infoText}>
            오늘 담당한 집안일을 다른 구성원에게 부탁하거나
            {'\n'}
            날짜를 조정할 수 있어요
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>대타가 필요한 집안일</Text>
        <Pressable style={styles.choreCard} onPress={() => {}}>
          <View>
            <Text style={styles.choreTitle}>{selectedChore}</Text>
            <Text style={styles.choreSub}>오늘 담당</Text>
          </View>
          <View style={styles.choreIcon}>
            <Text style={styles.choreIconText}>🍽️</Text>
          </View>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>대타 사유</Text>
        <View style={styles.reasonGrid}>
          {reasons.map((item) => {
            const active = reason === item;
            return (
              <Pressable
                key={item}
                style={[styles.reasonButton, active && styles.reasonButtonActive]}
                onPress={() => setReason(item)}
              >
                <Text style={[styles.reasonLabel, active && styles.reasonLabelActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>조정 방법</Text>
        <View style={styles.methodList}>
          {methods.map((item) => {
            const active = method === item.id;
            return (
              <Pressable
                key={item.id}
                style={[
                  styles.methodCard,
                  { backgroundColor: item.bg },
                  active && { borderColor: colors.primary, borderWidth: 1.5 },
                ]}
                onPress={() => setMethod(item.id)}
              >
                <View style={[styles.methodIcon, { backgroundColor: `${item.tone}25` }]}>
                  <Feather name={item.icon} size={18} color={item.tone} />
                </View>
                <View style={styles.methodBody}>
                  <Text style={styles.methodTitle}>{item.title}</Text>
                  <Text style={styles.methodText}>{item.description}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.tipCard}>
        <Feather name="alert-circle" size={14} color="#d7b96a" />
        <Text style={styles.tipText}>대타를 3회 이상 신청하면 집안일 분배 점수를 받을 수 없어요</Text>
      </View>

      <PrimaryButton
        label="대타 요청하기"
        onPress={() => {
          if (!reason) {
            Alert.alert('대타 신청', '사유를 선택해주세요.');
            return;
          }
          addSubstituteRequest('문성원', selectedChore, reason);
          navigation.navigate('Main', { screen: 'Notifications' });
        }}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  infoCard: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  infoIcon: {
    width: 24,
    alignItems: 'center',
    paddingTop: 2,
  },
  infoBody: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.text.secondary,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 10,
  },
  choreCard: {
    minHeight: 62,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  choreTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  choreSub: {
    marginTop: 4,
    fontSize: 11,
    color: colors.text.secondary,
  },
  choreIcon: {
    width: 28,
    height: 28,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff5f7',
  },
  choreIconText: {
    fontSize: 13,
  },
  reasonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  reasonButton: {
    width: '47%',
    minHeight: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  reasonButtonActive: {
    borderColor: colors.primary,
    backgroundColor: '#fff5f7',
  },
  reasonLabel: {
    fontSize: 13,
    color: colors.text.primary,
  },
  reasonLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  methodList: {
    gap: 12,
  },
  methodCard: {
    minHeight: 74,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  methodIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodBody: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 4,
  },
  methodText: {
    fontSize: 11,
    lineHeight: 16,
    color: colors.text.secondary,
  },
  tipCard: {
    minHeight: 42,
    borderRadius: 14,
    backgroundColor: '#fff9eb',
    borderWidth: 1,
    borderColor: '#f3e1a4',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    marginBottom: 18,
  },
  tipText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
    color: '#9c8352',
  },
});

export default SubstituteRequestScreen;
