import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Screen } from '../components/shared/ui';
import { colors } from '../styles/colors';

const members = [
  { id: '1', name: '김철수', done: true },
  { id: '2', name: '이영희', done: true },
  { id: '3', name: '박민수', done: false },
];

const VotingWaitingScreen = ({ navigation }: { navigation: any }) => {
  const [votedCount, setVotedCount] = useState(2);
  const totalMembers = 3;

  useEffect(() => {
    const voteTimer = setTimeout(() => setVotedCount(3), 3000);
    const finishTimer = setTimeout(
      () => navigation.replace('CleanlinessStandard', { mode: 'result' }),
      4500
    );

    return () => {
      clearTimeout(voteTimer);
      clearTimeout(finishTimer);
    };
  }, [navigation]);

  return (
    <Screen scroll>
      <Card style={styles.card}>
        <View style={styles.illustrationWrap}>
          <View style={styles.personBody} />
          <View style={styles.personHead} />
          <View style={styles.spinner} />
        </View>

        <Text style={styles.title}>모든 구성원이 투표할 때까지{'\n'}조금만 기다려주세요!</Text>

        <View style={styles.progressHeader}>
          <Feather name="users" size={18} color={colors.primary} />
          <Text style={styles.progressText}>
            <Text style={styles.progressStrong}>{votedCount}</Text> / {totalMembers} 투표 완료
          </Text>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${(votedCount / totalMembers) * 100}%` }]} />
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>모든 가족의 의견이 모아지면{'\n'}청결 기준이 자동으로 정해집니다.</Text>
        </View>

        <View style={styles.memberWrap}>
          <Text style={styles.memberTitle}>투표 현황</Text>
          {members.map((member, index) => {
            const done = index < votedCount;
            return (
              <View key={member.id} style={styles.memberRow}>
                <View style={styles.memberLeft}>
                  <View style={[styles.memberBadge, { backgroundColor: done ? '#d6efdf' : '#ece7ef' }]}>
                    <Text style={styles.memberBadgeText}>{member.name.charAt(0)}</Text>
                  </View>
                  <Text style={styles.memberName}>{member.name}</Text>
                </View>
                <Text style={[styles.memberStatus, done ? styles.memberDone : styles.memberPending]}>
                  {done ? '완료' : '...'}
                </Text>
              </View>
            );
          })}
        </View>
      </Card>
    </Screen>
  );
};

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  illustrationWrap: {
    width: 120,
    height: 120,
    marginBottom: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personHead: {
    position: 'absolute',
    top: 18,
    width: 22,
    height: 22,
    borderRadius: 999,
    backgroundColor: colors.pink,
  },
  personBody: {
    width: 36,
    height: 48,
    borderRadius: 18,
    backgroundColor: colors.mint,
    opacity: 0.75,
  },
  spinner: {
    position: 'absolute',
    right: 18,
    top: 8,
    width: 28,
    height: 28,
    borderRadius: 999,
    borderWidth: 4,
    borderColor: '#f5f0e8',
    borderTopColor: colors.primary,
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 18,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  progressText: {
    fontSize: 16,
    color: colors.text.secondary,
  },
  progressStrong: {
    color: colors.primary,
    fontWeight: '800',
  },
  progressBar: {
    width: '100%',
    height: 12,
    borderRadius: 999,
    backgroundColor: '#f1eef2',
    overflow: 'hidden',
    marginBottom: 18,
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  infoBox: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: '#f7f2f7',
    padding: 18,
    marginBottom: 20,
  },
  infoText: {
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.secondary,
  },
  memberWrap: {
    width: '100%',
  },
  memberTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.secondary,
    marginBottom: 12,
  },
  memberRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  memberLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  memberBadge: {
    width: 30,
    height: 30,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.secondary,
  },
  memberName: {
    fontSize: 15,
    color: colors.text.primary,
  },
  memberStatus: {
    fontSize: 13,
    fontWeight: '700',
  },
  memberDone: {
    color: '#55b86d',
  },
  memberPending: {
    color: colors.text.muted,
  },
});

export default VotingWaitingScreen;
