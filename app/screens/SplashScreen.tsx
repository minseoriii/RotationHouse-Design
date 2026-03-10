import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';

import { Screen } from '../components/shared/ui';
import { colors } from '../styles/colors';

const SplashScreen = () => {
  const bounceValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceValue, {
          toValue: -14,
          duration: 550,
          useNativeDriver: true,
        }),
        Animated.timing(bounceValue, {
          toValue: 0,
          duration: 550,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [bounceValue]);

  return (
    <Screen padded={false}>
      <View style={styles.container}>
        <Animated.View style={[styles.logoWrap, { transform: [{ translateY: bounceValue }] }]}>
          <Text style={styles.logo}>RH</Text>
        </Animated.View>
        <Text style={styles.title}>우리집</Text>
        <Text style={styles.subtitle}>함께 만드는 깨끗한 공간</Text>
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  logoWrap: {
    width: 108,
    height: 108,
    borderRadius: 30,
    marginBottom: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 5,
  },
  logo: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.text.primary,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 15,
    color: colors.text.secondary,
  },
  dots: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 28,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
});

export default SplashScreen;
