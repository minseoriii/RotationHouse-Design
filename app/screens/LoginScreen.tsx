import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { Card, Screen } from '../components/shared/ui';
import { colors } from '../styles/colors';

const LoginScreen = ({ navigation }: { navigation: any }) => {
  return (
    <Screen>
      <View style={styles.container}>
        <Card style={styles.logoCard}>
          <View style={styles.logoBox}>
            <Feather name="home" size={38} color={colors.primary} />
          </View>
          <Text style={styles.title}>우리집에 오신 것을 환영해요!</Text>
          <Text style={styles.subtitle}>함께 사는 공간, 함께 나누는 집안일</Text>
        </Card>

        <View style={styles.buttons}>
          <Pressable
            onPress={() => navigation.navigate('CreateOrJoin')}
            style={[styles.loginButton, styles.kakaoButton]}
          >
            <Feather name="message-circle" size={20} color="#111" />
            <Text style={styles.kakaoLabel}>카카오로 시작하기</Text>
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('CreateOrJoin')}
            style={[styles.loginButton, styles.googleButton]}
          >
            <Feather name="globe" size={20} color="#4285F4" />
            <Text style={styles.googleLabel}>Google로 시작하기</Text>
          </Pressable>
        </View>

        <Text style={styles.footnote}>
          로그인하면 서비스 이용약관 및 개인정보처리방침에 동의하게 됩니다.
        </Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  logoCard: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logoBox: {
    width: 88,
    height: 88,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text.primary,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 14,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  buttons: {
    gap: 12,
  },
  loginButton: {
    minHeight: 60,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  kakaoButton: {
    backgroundColor: '#FEE500',
  },
  kakaoLabel: {
    color: '#111',
    fontSize: 16,
    fontWeight: '700',
  },
  googleButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  googleLabel: {
    color: colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
  },
  footnote: {
    marginTop: 22,
    fontSize: 12,
    lineHeight: 18,
    color: colors.text.muted,
    textAlign: 'center',
  },
});

export default LoginScreen;
