import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';

import { colors } from '../../styles/colors';

export function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: {
  startDate: Date | null;
  endDate: Date | null;
  onStartDateChange: (date: Date) => void;
  onEndDateChange: (date: Date) => void;
}) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selecting, setSelecting] = useState<'start' | 'end'>('start');
  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  const days = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const entries: Array<Date | null> = [];

    for (let i = 0; i < firstDay.getDay(); i += 1) {
      entries.push(null);
    }
    for (let i = 1; i <= lastDay.getDate(); i += 1) {
      entries.push(new Date(year, month, i));
    }
    return entries;
  }, [currentMonth]);

  const isSameDay = (a: Date | null, b: Date | null) =>
    !!a &&
    !!b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  const isInRange = (date: Date) => !!startDate && !!endDate && date >= startDate && date <= endDate;

  const onDatePress = (date: Date) => {
    if (selecting === 'start') {
      onStartDateChange(date);
      setSelecting('end');
      return;
    }

    if (startDate && date < startDate) {
      onStartDateChange(date);
      onEndDateChange(startDate);
    } else {
      onEndDateChange(date);
    }
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.topTabs}>
        <Pressable style={[styles.topTab, selecting === 'start' && styles.topTabActive]} onPress={() => setSelecting('start')}>
          <Text style={[styles.topTabLabel, selecting === 'start' && styles.topTabLabelActive]}>
            시작일: {startDate ? `${startDate.getMonth() + 1}/${startDate.getDate()}` : '선택'}
          </Text>
        </Pressable>
        <Pressable style={[styles.topTab, selecting === 'end' && styles.topTabActive]} onPress={() => setSelecting('end')}>
          <Text style={[styles.topTabLabel, selecting === 'end' && styles.topTabLabelActive]}>
            마감일: {endDate ? `${endDate.getMonth() + 1}/${endDate.getDate()}` : '선택'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.monthRow}>
        <Pressable onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}>
          <Feather name="chevron-left" size={20} color={colors.text.primary} />
        </Pressable>
        <View style={styles.monthLabelWrap}>
          <Feather name="calendar" size={16} color={colors.primary} />
          <Text style={styles.monthLabel}>{currentMonth.getFullYear()}년 {currentMonth.getMonth() + 1}월</Text>
        </View>
        <Pressable onPress={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}>
          <Feather name="chevron-right" size={20} color={colors.text.primary} />
        </Pressable>
      </View>

      <View style={styles.calendar}>
        {weekDays.map((day) => (
          <Text key={day} style={styles.weekDay}>{day}</Text>
        ))}
        {days.map((day, index) => {
          if (!day) {
            return <View key={`empty-${index}`} style={styles.dayCell} />;
          }

          const start = isSameDay(day, startDate);
          const end = isSameDay(day, endDate);
          const inRange = isInRange(day);
          const today = isSameDay(day, new Date());

          return (
            <Pressable
              key={`${day.toISOString()}-${index}`}
              style={[
                styles.dayCell,
                styles.dayButton,
                (start || end) && styles.dayButtonActive,
                !start && !end && inRange && styles.dayButtonRange,
                !start && !end && !inRange && today && styles.dayButtonToday,
              ]}
              onPress={() => onDatePress(day)}
            >
              <Text style={[styles.dayLabel, (start || end) && styles.dayLabelActive]}>{day.getDate()}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 22,
    padding: 16,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topTabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  topTab: {
    flex: 1,
    minHeight: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f1f1',
  },
  topTabActive: {
    backgroundColor: colors.primary,
  },
  topTabLabel: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  topTabLabelActive: {
    color: colors.white,
    fontWeight: '700',
  },
  monthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  monthLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monthLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  weekDay: {
    width: '13%',
    textAlign: 'center',
    fontSize: 12,
    color: colors.text.secondary,
    marginBottom: 4,
  },
  dayCell: {
    width: '13%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayButton: {
    borderRadius: 10,
  },
  dayButtonActive: {
    backgroundColor: colors.primary,
  },
  dayButtonRange: {
    backgroundColor: '#fde8ee',
  },
  dayButtonToday: {
    borderWidth: 1,
    borderColor: colors.primary,
  },
  dayLabel: {
    fontSize: 12,
    color: colors.text.primary,
  },
  dayLabelActive: {
    color: colors.white,
    fontWeight: '700',
  },
});
