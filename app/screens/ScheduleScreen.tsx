import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Screen, SecondaryButton } from '../components/shared/ui';
import { toggleChore, useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';

const ScheduleScreen = ({ navigation }: { navigation: any }) => {
  const { homeName, chores } = useAppStore();
  const completedCount = chores.filter((chore) => chore.completed).length;
  const progress = chores.length ? completedCount / chores.length : 0;

  return (
    <Screen scroll>
      <View style={styles.header}>
        <View>
          <Text style={styles.homeName}>{homeName}</Text>
          <Text style={styles.homeSubtitle}>오늘도 깨끗한 하루 보내요! ✨</Text>
        </View>
        <Pressable style={styles.headerButton}>
          <Feather name="gift" size={20} color={colors.primary} />
        </Pressable>
      </View>

      <Card style={styles.progressCard}>
        <Text style={styles.progressLabel}>오늘의 진행률</Text>
        <Text style={styles.progressValue}>
          {completedCount}/{chores.length}
        </Text>
        <View style={styles.progressRing}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </Card>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>오늘 할 일</Text>
        <Pressable style={styles.addLink} onPress={() => navigation.getParent()?.navigate('AddChore')}>
          <Feather name="plus" size={16} color={colors.primary} />
          <Text style={styles.addLinkLabel}>추가</Text>
        </Pressable>
      </View>

      <View style={styles.choreList}>
        {chores.map((chore) => (
          <Card key={chore.id} style={[styles.choreCard, chore.completed && styles.choreCardDone]}>
            <Pressable onPress={() => toggleChore(chore.id)} style={styles.checkCircle}>
              <View
                style={[
                  styles.checkInner,
                  chore.completed && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
              >
                {chore.completed ? <Feather name="check" size={14} color={colors.white} /> : null}
              </View>
            </Pressable>

            <View style={styles.choreBody}>
              <View style={styles.choreTitleRow}>
                <Text style={[styles.choreTitle, chore.completed && styles.choreTitleDone]}>{chore.title}</Text>
                {chore.space ? <Text style={styles.spaceBadge}>{chore.space}</Text> : null}
              </View>
              <View style={styles.assigneeRow}>
                <View style={[styles.assigneeDot, { backgroundColor: chore.color }]} />
                <Text style={styles.assigneeText}>{chore.assignee}</Text>
              </View>
            </View>

            <Pressable style={styles.moreButton}>
              <Feather name="more-vertical" size={16} color={colors.text.muted} />
            </Pressable>
          </Card>
        ))}
      </View>

      <Card style={styles.substituteCard}>
        <Text style={styles.substituteSmall}>오늘 할 일을 못하시겠나요?</Text>
        <Text style={styles.substituteTitle}>대타 기능을 이용해보세요</Text>
        <SecondaryButton 
          label="대타 신청" 
          onPress={() => navigation.getParent()?.navigate('SubstituteRequest')} 
        />
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
    backgroundColor: colors.white,
    marginHorizontal: -16,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  homeName: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text.primary,
  },
  homeSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: colors.text.secondary,
  },
  headerButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  progressCard: {
    marginBottom: 22,
  },
  progressLabel: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  progressValue: {
    marginTop: 6,
    fontSize: 32,
    fontWeight: '800',
    color: colors.text.primary,
  },
  progressRing: {
    marginTop: 16,
    height: 12,
    borderRadius: 999,
    backgroundColor: '#f0e7dd',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text.primary,
  },
  addLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  addLinkLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  choreList: {
    gap: 12,
  },
  choreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  choreCardDone: {
    opacity: 0.65,
  },
  checkCircle: {
    padding: 4,
  },
  checkInner: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#d2d2d2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  choreBody: {
    flex: 1,
  },
  choreTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  choreTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
  },
  choreTitleDone: {
    textDecorationLine: 'line-through',
    color: colors.text.secondary,
  },
  spaceBadge: {
    fontSize: 11,
    color: colors.text.secondary,
    backgroundColor: '#f4f4f4',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  assigneeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  assigneeDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  assigneeText: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  moreButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  substituteCard: {
    marginTop: 18,
    gap: 10,
    alignItems: 'center',
  },
  substituteSmall: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  substituteTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
});

export default ScheduleScreen;