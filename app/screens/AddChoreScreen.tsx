import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Field, Header, Label, PrimaryButton, Screen } from '../components/shared/ui';
import { addChore, useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';
import { SpaceSelector } from '../components/chore/SpaceSelector';
import { DateRangePicker } from '../components/chore/DateRangePicker';
import { FrequencyModal } from '../components/chore/FrequencyModal';

const chorePresets = [
  '건조기 필터 교체',
  '청소기 필터 교체',
  '에어컨 청소',
  '냉장고 정리',
  '베란다 청소',
  '환기구 청소',
  '전구 교체',
  '가습기 필터 교체',
  '침구 세탁',
  '수건 빨래',
];

const distributions = [
  { id: 'fixed', label: '고정', description: '특정 사람이 계속 담당', color: colors.pink, icon: 'anchor' as const },
  { id: 'rotation', label: '로테이션', description: '순서대로 돌아가며 담당', color: colors.lavender, icon: 'refresh-cw' as const },
  { id: 'random', label: '복불복', description: '랜덤으로 분배', color: colors.mint, icon: 'shuffle' as const },
];

const AddChoreScreen = ({ navigation }: { navigation: any }) => {
  const { members } = useAppStore();
  const [choreName, setChoreName] = useState('');
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [assignee, setAssignee] = useState('');
  const [distribution, setDistribution] = useState<'fixed' | 'rotation' | 'random'>('fixed');
  const [frequency, setFrequency] = useState('매일');
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [showPresets, setShowPresets] = useState(false);
  const [showFrequencyModal, setShowFrequencyModal] = useState(false);

  return (
    <Screen scroll>
      <Header title="집안일 추가" subtitle="새로운 집안일을 추가하고 분담 방식을 정하세요" onBack={() => navigation.goBack()} />

      <View style={styles.section}>
        <Label>집안일 이름</Label>
        <Field value={choreName} onChangeText={setChoreName} placeholder="예: 설거지, 청소, 분리수거" />
      </View>

      <View style={styles.section}>
        <Label>공간 선택</Label>
        <SpaceSelector selectedSpace={selectedSpace} onSelect={setSelectedSpace} />
      </View>

      <View style={styles.section}>
        <Label>시작일 / 마감일</Label>
        <DateRangePicker
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </View>

      <View style={styles.section}>
        <Label>분담 방식</Label>
        <View style={styles.distributionGrid}>
          {distributions.map((item) => {
            const active = item.id === distribution;
            return (
              <Pressable
                key={item.id}
                onPress={() => setDistribution(item.id as typeof distribution)}
                style={[styles.distributionCard, active && styles.distributionCardActive]}
              >
                <View style={[styles.distributionIcon, { backgroundColor: `${item.color}55` }]}>
                  <Feather name={item.icon} size={18} color={item.color} />
                </View>
                <Text style={styles.distributionTitle}>{item.label}</Text>
                <Text style={styles.distributionText}>{item.description}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {distribution === 'fixed' ? (
        <View style={styles.section}>
          <Label>담당자 선택</Label>
          <View style={styles.memberGrid}>
            {members.map((member) => {
              const active = assignee === member.name;
              return (
                <Pressable
                  key={member.id}
                  style={[styles.memberCard, active && styles.memberCardActive]}
                  onPress={() => setAssignee(member.name)}
                >
                  <View style={[styles.memberAvatar, { backgroundColor: member.color }]}>
                    <Text style={styles.memberAvatarLabel}>{member.avatar}</Text>
                  </View>
                  <Text style={[styles.memberName, active && styles.memberNameActive]}>{member.name}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}

      <View style={styles.section}>
        <Label>주기 설정</Label>
        <Pressable style={styles.frequencyButton} onPress={() => setShowFrequencyModal(true)}>
          <Text style={styles.frequencyLabel}>{frequency}</Text>
          <Feather name="chevron-right" size={18} color={colors.text.secondary} />
        </Pressable>
      </View>

      <Card style={styles.presetCard}>
        <Pressable style={styles.presetHeader} onPress={() => setShowPresets((value) => !value)}>
          <View style={styles.presetLeft}>
            <Feather name="sun" size={18} color={colors.primary} />
            <Text style={styles.presetTitle}>집안일 추천</Text>
          </View>
          <Text style={styles.presetToggle}>{showPresets ? '닫기' : '펼치기'}</Text>
        </Pressable>

        {showPresets ? (
          <View style={styles.presetList}>
            {chorePresets.map((preset) => (
              <Pressable
                key={preset}
                style={styles.presetItem}
                onPress={() => {
                  setChoreName(preset);
                  setShowPresets(false);
                }}
              >
                <Text style={styles.presetItemLabel}>{preset}</Text>
              </Pressable>
            ))}
          </View>
        ) : null}
      </Card>

      <PrimaryButton
        label="집안일 추가하기"
        onPress={() => {
          if (!choreName.trim() || !selectedSpace || (distribution === 'fixed' && !assignee)) {
            Alert.alert('집안일 추가', '필수 항목을 모두 입력해주세요.');
            return;
          }

          addChore({
            id: `${Date.now()}`,
            title: choreName.trim(),
            assignee: distribution === 'fixed' ? assignee : distribution === 'rotation' ? '로테이션' : '랜덤',
            completed: false,
            color: colors.primary,
            space: selectedSpace,
            frequency,
            startDate: startDate?.toISOString() ?? null,
            endDate: endDate?.toISOString() ?? null,
          });

          navigation.goBack();
        }}
      />

      <FrequencyModal
        visible={showFrequencyModal}
        initialLabel={frequency}
        onClose={() => setShowFrequencyModal(false)}
        onApply={setFrequency}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 22,
  },
  distributionGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  distributionCard: {
    flex: 1,
    minHeight: 150,
    borderRadius: 20,
    padding: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  distributionCardActive: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  distributionIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  distributionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  distributionText: {
    marginTop: 6,
    fontSize: 12,
    lineHeight: 18,
    color: colors.text.secondary,
  },
  memberGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  memberCard: {
    width: '47%',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  memberCardActive: {
    borderWidth: 2,
    borderColor: colors.primary,
    backgroundColor: '#fff7f9',
  },
  memberAvatar: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberAvatarLabel: {
    color: colors.white,
    fontWeight: '700',
  },
  memberName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  memberNameActive: {
    color: colors.primary,
  },
  frequencyButton: {
    minHeight: 54,
    borderRadius: 18,
    paddingHorizontal: 18,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  frequencyLabel: {
    fontSize: 15,
    color: colors.text.primary,
  },
  presetCard: {
    marginBottom: 18,
  },
  presetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  presetLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  presetTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  presetToggle: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  presetList: {
    gap: 8,
    marginTop: 14,
  },
  presetItem: {
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#faf7fb',
  },
  presetItemLabel: {
    fontSize: 14,
    color: colors.text.primary,
  },
});

export default AddChoreScreen;
