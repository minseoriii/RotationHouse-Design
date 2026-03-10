import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Field, Header, Label, PrimaryButton, Screen } from '../components/shared/ui';
import { setHomeDetails } from '../state/app-store';
import { colors } from '../styles/colors';

const options = [2, 3, 4, 5, 6];

const CreateHomeScreen = ({ navigation }: { navigation: any }) => {
  const [homeName, setHomeName] = useState('');
  const [memberCount, setMemberCount] = useState(2);

  const handleNext = () => {
    if (!homeName.trim()) {
      return;
    }
    setHomeDetails(homeName.trim(), memberCount);
    navigation.navigate('SelectLayout');
  };

  return (
    <Screen scroll>
      <Header title="집 생성하기" onBack={() => navigation.goBack()} />

      <View style={styles.section}>
        <Label>우리집 이름</Label>
        <Field value={homeName} onChangeText={setHomeName} placeholder="예: 행복한 우리집" />
      </View>

      <View style={styles.section}>
        <Label>예상 구성원 수</Label>
        <Card>
          <View style={styles.memberHeader}>
            <View style={styles.memberLabel}>
              <Feather name="users" size={18} color={colors.primary} />
              <Text style={styles.memberValue}>{memberCount}명</Text>
            </View>
          </View>
          <View style={styles.memberGrid}>
            {options.map((count) => (
              <Pressable
                key={count}
                onPress={() => setMemberCount(count)}
                style={[styles.memberChip, memberCount === count && styles.memberChipActive]}
              >
                <Text
                  style={[
                    styles.memberChipLabel,
                    memberCount === count && styles.memberChipLabelActive,
                  ]}
                >
                  {count}
                </Text>
              </Pressable>
            ))}
          </View>
        </Card>
      </View>

      <Card style={styles.infoCard}>
        <Text style={styles.infoText}>집 이름과 구성원 수는 나중에 변경할 수 있어요</Text>
      </Card>

      <PrimaryButton label="다음" onPress={handleNext} disabled={!homeName.trim()} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  section: {
    marginBottom: 22,
  },
  memberHeader: {
    marginBottom: 16,
  },
  memberLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  memberValue: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text.primary,
  },
  memberGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  memberChip: {
    flex: 1,
    minWidth: 52,
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f1f1',
  },
  memberChipActive: {
    backgroundColor: colors.primary,
  },
  memberChipLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
  },
  memberChipLabelActive: {
    color: colors.white,
  },
  infoCard: {
    marginBottom: 18,
    backgroundColor: '#fff9f5',
  },
  infoText: {
    fontSize: 14,
    color: colors.text.secondary,
  },
});

export default CreateHomeScreen;
