import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { colors } from '../../styles/colors';

const presets = [
  { id: 'daily', label: '매일' },
  { id: 'twice', label: '주 2회' },
  { id: 'weekly', label: '주 1회' },
  { id: 'biweekly', label: '격주' },
  { id: 'monthly', label: '월 1회' },
  { id: 'custom-days', label: '맞춤설정' },
];

const weekDays = [
  { id: 'mon', short: '월', label: '월요일' },
  { id: 'tue', short: '화', label: '화요일' },
  { id: 'wed', short: '수', label: '수요일' },
  { id: 'thu', short: '목', label: '목요일' },
  { id: 'fri', short: '금', label: '금요일' },
  { id: 'sat', short: '토', label: '토요일' },
  { id: 'sun', short: '일', label: '일요일' },
];

export function FrequencyModal({
  visible,
  initialLabel,
  onClose,
  onApply,
}: {
  visible: boolean;
  initialLabel: string;
  onClose: () => void;
  onApply: (value: string) => void;
}) {
  const [selectedType, setSelectedType] = useState(
    presets.find((item) => item.label === initialLabel)?.id ?? 'daily'
  );
  const [selectedDays, setSelectedDays] = useState<string[]>([]);

  const toggleDay = (id: string) => {
    setSelectedDays((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  const apply = () => {
    if (selectedType === 'custom-days' && selectedDays.length) {
      const label = selectedDays
        .map((id) => weekDays.find((day) => day.id === id)?.short)
        .join(', ');
      onApply(`반복: ${label}`);
      onClose();
      return;
    }

    const preset = presets.find((item) => item.id === selectedType);
    onApply(preset?.label ?? '매일');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.header}>
            <Text style={styles.title}>주기 설정</Text>
            <Pressable onPress={onClose}>
              <Feather name="x" size={20} color={colors.text.primary} />
            </Pressable>
          </View>

          <Text style={styles.sectionTitle}>일정</Text>
          <View style={styles.list}>
            {presets.map((preset) => {
              const active = preset.id === selectedType;
              return (
                <Pressable
                  key={preset.id}
                  style={[styles.option, active && styles.optionActive]}
                  onPress={() => setSelectedType(preset.id)}
                >
                  <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>{preset.label}</Text>
                </Pressable>
              );
            })}
          </View>

          {selectedType === 'custom-days' ? (
            <View style={styles.customBox}>
              <Text style={styles.customTitle}>반복 요일</Text>
              <View style={styles.daysRow}>
                {weekDays.map((day) => {
                  const active = selectedDays.includes(day.id);
                  return (
                    <Pressable
                      key={day.id}
                      style={[styles.dayChip, active && styles.dayChipActive]}
                      onPress={() => toggleDay(day.id)}
                    >
                      <Text style={[styles.dayLabel, active && styles.dayLabelActive]}>{day.short}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ) : null}

          <View style={styles.footer}>
            <Pressable style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelLabel}>취소</Text>
            </Pressable>
            <Pressable style={styles.applyButton} onPress={apply}>
              <Text style={styles.applyLabel}>적용</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: colors.white,
    padding: 22,
    gap: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text.primary,
  },
  sectionTitle: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  list: {
    gap: 10,
  },
  option: {
    minHeight: 48,
    borderRadius: 16,
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: '#f4f4f4',
  },
  optionActive: {
    backgroundColor: '#fde8ee',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  optionLabel: {
    fontSize: 15,
    color: colors.text.primary,
  },
  optionLabelActive: {
    fontWeight: '700',
  },
  customBox: {
    borderRadius: 18,
    padding: 16,
    backgroundColor: '#faf7fb',
  },
  customTitle: {
    fontSize: 13,
    color: colors.text.secondary,
    marginBottom: 10,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayChip: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#efefef',
  },
  dayChipActive: {
    backgroundColor: colors.primary,
  },
  dayLabel: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  dayLabelActive: {
    color: colors.white,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    gap: 10,
  },
  cancelButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e7d8f0',
  },
  cancelLabel: {
    color: colors.text.primary,
    fontWeight: '700',
  },
  applyButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e7a0b2',
  },
  applyLabel: {
    color: colors.white,
    fontWeight: '700',
  },
});
