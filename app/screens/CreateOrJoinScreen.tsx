import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Screen } from '../components/shared/ui';
import { colors } from '../styles/colors';

const CreateOrJoinScreen = ({ navigation }: { navigation: any }) => {
  return (
    <Screen>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.iconBox}>
            <Feather name="home" size={34} color={colors.primary} />
          </View>
          <Text style={styles.title}>우리집을 시작해볼까요?</Text>
          <Text style={styles.subtitle}>함께 살고 있는 집을 생성하거나{'\n'}초대 코드를 통해 참여하세요</Text>
        </View>

        <View style={styles.actions}>
          <Pressable onPress={() => navigation.navigate('CreateHome')}>
            <Card style={styles.optionCard}>
              <View style={[styles.optionIcon, { backgroundColor: colors.pink }]}>
                <Feather name="plus" size={24} color={colors.white} />
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>집 생성하기</Text>
                <Text style={styles.optionSubtitle}>새로운 우리집을 만들어요</Text>
              </View>
              <Feather name="chevron-right" size={22} color={colors.text.muted} />
            </Card>
          </Pressable>

          <Pressable onPress={() => navigation.navigate('JoinHome')}>
            <Card style={styles.optionCard}>
              <View style={[styles.optionIcon, { backgroundColor: colors.lavender }]}>
                <Feather name="user-plus" size={22} color={colors.white} />
              </View>
              <View style={styles.optionText}>
                <Text style={styles.optionTitle}>집 참여하기</Text>
                <Text style={styles.optionSubtitle}>초대 코드를 통해 참여해요</Text>
              </View>
              <Feather name="chevron-right" size={22} color={colors.text.muted} />
            </Card>
          </Pressable>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  iconBox: {
    width: 78,
    height: 78,
    borderRadius: 26,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text.primary,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  actions: {
    gap: 14,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  optionIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text.primary,
  },
  optionSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: colors.text.secondary,
  },
});

export default CreateOrJoinScreen;
