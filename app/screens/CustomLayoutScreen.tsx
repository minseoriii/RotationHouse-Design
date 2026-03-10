import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors } from '../styles/colors';

interface NavigationProp {
  navigation: any;
}

const CustomLayoutScreen = ({ navigation }: NavigationProp) => {
  const handleComplete = () => {
    // 여기서 실제 로그인 상태를 업데이트하고
    // 메인 네비게이터로 이동
    navigation.navigate('Schedule');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={28} color={colors.foreground} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>공간 설정</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>공간을 추가해주세요</Text>
        <Text style={styles.description}>
          거실, 침실, 욕실 등 집의 공간들을 추가할 수 있습니다.
        </Text>

        <View style={styles.placeholder}>
          <Feather name="home" size={48} color={colors.muted_foreground} />
          <Text style={styles.placeholderText}>공간 추가 기능</Text>
        </View>

        <TouchableOpacity
          style={styles.completeButton}
          onPress={handleComplete}
          activeOpacity={0.8}
        >
          <Text style={styles.completeButtonText}>완료</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.foreground,
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: colors.muted_foreground,
    marginBottom: 40,
  },
  placeholder: {
    backgroundColor: colors.primary_lighter,
    borderRadius: 12,
    padding: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  placeholderText: {
    marginTop: 12,
    fontSize: 14,
    color: colors.muted_foreground,
  },
  completeButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  completeButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CustomLayoutScreen;
