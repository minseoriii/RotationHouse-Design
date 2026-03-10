import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Header, PrimaryButton, Screen } from '../components/shared/ui';
import { colors } from '../styles/colors';

const standards = [
  { id: 'casual', emoji: '😊', label: '대충', description: '하는 것에 의의를 둔다', color: colors.yellow },
  { id: 'normal', emoji: '😐', label: '보통', description: '눈에 보이는 더러움은 없고 깔끔해 보이는 정도', color: colors.mint },
  { id: 'thorough', emoji: '😊', label: '꼼꼼', description: '먼지 한 톨 없이 매우 깔끔', color: colors.blue },
] as const;

const votes = {
  casual: 1,
  normal: 2,
  thorough: 0,
};

const CleanlinessStandardScreen = ({ navigation, route }: { navigation: any; route: any }) => {
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const mode = route.params?.mode ?? 'vote';

  const finalStandard = useMemo(() => {
    const weighted = [
      ...Array(votes.casual).fill('casual'),
      ...Array(votes.normal).fill('normal'),
      ...Array(votes.thorough).fill('thorough'),
    ] as Array<(typeof standards)[number]['id']>;
    const middle = weighted[Math.floor(weighted.length / 2)];
    return standards.find((item) => item.id === middle) ?? standards[1];
  }, []);

  if (mode === 'result') {
    return (
      <Screen scroll>
        <Card style={styles.resultCard}>
          <View style={styles.resultIcon}>
            <Feather name="check" size={34} color={colors.white} />
          </View>
          <Text style={styles.resultTitle}>투표가 완료되었어요!</Text>
          <Text style={styles.resultSubtitle}>구성원들의 의견을 모았습니다</Text>

          <View style={styles.finalCard}>
            <Text style={styles.finalLabel}>우리 집의 청결 기준은</Text>
            <Text style={styles.finalEmoji}>{finalStandard.emoji}</Text>
            <Text style={styles.finalTitle}>{finalStandard.label}</Text>
            <Text style={styles.finalDesc}>{finalStandard.description}</Text>
          </View>

          <Card style={styles.voteSummary}>
            <Text style={styles.summaryTitle}>투표 결과</Text>
            {standards.map((standard) => (
              <View key={standard.id} style={styles.summaryRow}>
                <Text style={styles.summaryLeft}>
                  {standard.emoji} {standard.label}
                </Text>
                <Text style={styles.summaryRight}>{votes[standard.id]}명</Text>
              </View>
            ))}
          </Card>

          <PrimaryButton label="우리집으로 가기" onPress={() => navigation.navigate('Main')} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Header title="청결 기준 설정" subtitle="우리 집의 청결 기준을 함께 정해요" />

      <Card style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Feather name="users" size={18} color={colors.primary} />
          <View style={styles.infoTextWrap}>
            <Text style={styles.infoTitle}>모든 구성원이 투표해요</Text>
            <Text style={styles.infoText}>가장 많은 표를 받은 기준이 우리 집의 청결 기준이 됩니다</Text>
          </View>
        </View>
      </Card>

      <View style={styles.options}>
        {standards.map((standard) => {
          const active = selectedStandard === standard.id;
          return (
            <Pressable key={standard.id} onPress={() => setSelectedStandard(standard.id)}>
              <Card style={[styles.optionCard, active && styles.optionCardActive]}>
                <View style={[styles.optionEmojiWrap, { backgroundColor: `${standard.color}55` }]}>
                  <Text style={styles.optionEmoji}>{standard.emoji}</Text>
                </View>
                <View style={styles.optionBody}>
                  <Text style={styles.optionTitle}>{standard.label}</Text>
                  <Text style={styles.optionDesc}>{standard.description}</Text>
                </View>
              </Card>
            </Pressable>
          );
        })}
      </View>

      <PrimaryButton
        label="투표하기"
        onPress={() => navigation.navigate('VotingWaiting')}
        disabled={!selectedStandard}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  infoCard: {
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  infoTextWrap: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.text.secondary,
  },
  options: {
    gap: 14,
    marginBottom: 18,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  optionCardActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  optionEmojiWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionEmoji: {
    fontSize: 26,
  },
  optionBody: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.primary,
  },
  optionDesc: {
    marginTop: 6,
    fontSize: 13,
    color: colors.text.secondary,
  },
  resultCard: {
    alignItems: 'center',
    gap: 14,
  },
  resultIcon: {
    width: 72,
    height: 72,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.mint,
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text.primary,
  },
  resultSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  finalCard: {
    width: '100%',
    borderRadius: 22,
    padding: 22,
    backgroundColor: '#fff9f5',
    alignItems: 'center',
  },
  finalLabel: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  finalEmoji: {
    fontSize: 38,
    marginTop: 10,
  },
  finalTitle: {
    marginTop: 8,
    fontSize: 28,
    fontWeight: '800',
    color: colors.text.primary,
  },
  finalDesc: {
    marginTop: 8,
    fontSize: 13,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  voteSummary: {
    width: '100%',
    gap: 8,
  },
  summaryTitle: {
    fontSize: 12,
    color: colors.text.secondary,
    marginBottom: 4,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  summaryLeft: {
    fontSize: 14,
    color: colors.text.primary,
  },
  summaryRight: {
    fontSize: 14,
    color: colors.text.secondary,
  },
});

export default CleanlinessStandardScreen;
