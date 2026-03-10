import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Field, Header, Label, PrimaryButton, Screen } from '../components/shared/ui';
import { colors } from '../styles/colors';

const JoinHomeScreen = ({ navigation }: { navigation: any }) => {
  const [code, setCode] = useState('');

  const normalizedCode = code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);

  return (
    <Screen scroll>
      <Header title="집 참여하기" onBack={() => navigation.goBack()} />

      <Card style={styles.hero}>
        <View style={styles.heroIcon}>
          <Feather name="log-in" size={30} color={colors.white} />
        </View>
        <Text style={styles.heroTitle}>초대 코드를 입력하세요</Text>
        <Text style={styles.heroText}>함께 사는 가족이 보내준 코드를 입력해주세요</Text>
      </Card>

      <View style={styles.section}>
        <Label>초대 코드</Label>
        <Field value={normalizedCode} onChangeText={setCode} placeholder="예: ABC123" />
      </View>

      <Card style={styles.infoCard}>
        <Text style={styles.infoText}>초대 코드는 집을 만든 사람에게 받을 수 있어요</Text>
      </Card>

      <PrimaryButton
        label="참여하기"
        onPress={() => {
          if (normalizedCode.length !== 6) {
            Alert.alert('초대 코드', '6자리 코드를 모두 입력해주세요.');
            return;
          }
          navigation.navigate('Main');
        }}
        disabled={normalizedCode.length !== 6}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginBottom: 20,
  },
  heroIcon: {
    width: 72,
    height: 72,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.lavender,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text.primary,
  },
  heroText: {
    marginTop: 8,
    textAlign: 'center',
    fontSize: 14,
    color: colors.text.secondary,
  },
  section: {
    marginBottom: 20,
  },
  infoCard: {
    marginBottom: 18,
    backgroundColor: '#eef4ff',
  },
  infoText: {
    fontSize: 14,
    color: colors.text.secondary,
  },
});

export default JoinHomeScreen;
