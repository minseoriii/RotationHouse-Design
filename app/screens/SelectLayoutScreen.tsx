import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { Card, Header, PrimaryButton, Screen, SecondaryButton } from '../components/shared/ui';
import { setRooms, type Room, useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';

type PositionedRoom = Room & {
  position: { row: number; col: number };
};

const roomTypes = [
  { type: 'room' as const, label: '방', color: colors.pink, icon: 'bed-queen-outline' as const },
  { type: 'bathroom' as const, label: '화장실', color: colors.blue, icon: 'shower' as const },
  { type: 'kitchen' as const, label: '주방', color: colors.mint, icon: 'silverware-fork-knife' as const },
  { type: 'living' as const, label: '거실', color: colors.peach, icon: 'sofa-outline' as const },
  { type: 'balcony' as const, label: '베란다', color: colors.lavender, icon: 'flower-outline' as const },
];

const GRID_ROWS = 3;
const GRID_COLS = 3;

const SelectLayoutScreen = ({ navigation }: { navigation: any }) => {
  const { inviteCode } = useAppStore();
  const [rooms, setLocalRooms] = useState<PositionedRoom[]>([]);
  const [showCode, setShowCode] = useState(false);

  const gridRows = useMemo(() => {
    const maxRow = rooms.length ? Math.max(...rooms.map((room) => room.position.row)) : 0;
    return Math.max(maxRow + 1, GRID_ROWS);
  }, [rooms]);

  const getNextPosition = () => {
    const occupied = new Set(rooms.map((room) => `${room.position.row}-${room.position.col}`));

    let row = 0;
    while (true) {
      for (let col = 0; col < GRID_COLS; col += 1) {
        const key = `${row}-${col}`;
        if (!occupied.has(key)) {
          return { row, col };
        }
      }
      row += 1;
      if (row >= GRID_ROWS) {
        return null;
      }
    }
  };

  const addRoom = (type: (typeof roomTypes)[number]['type']) => {
    const position = getNextPosition();
    if (!position) {
      Alert.alert('공간 추가', '더 이상 공간을 추가할 수 없습니다!');
      return;
    }

    const roomType = roomTypes.find((item) => item.type === type);
    if (!roomType) {
      return;
    }

    const existingCount = rooms.filter((room) => room.type === type).length;
    setLocalRooms((current) => [
      ...current,
      {
        id: `${type}-${Date.now()}`,
        type,
        name: `${roomType.label} ${existingCount + 1}`,
        color: roomType.color,
        position,
      },
    ]);
  };

  const removeRoom = (id: string) => {
    setLocalRooms((current) => current.filter((room) => room.id !== id));
  };

  if (showCode) {
    return (
      <Screen scroll>
        <Card style={styles.codeCard}>
          <View style={styles.codeIcon}>
            <Feather name="check" size={34} color={colors.white} />
          </View>
          <Text style={styles.codeTitle}>우리집이 만들어졌어요!</Text>
          <Text style={styles.codeSubtitle}>아래 코드를 공유해서 가족들을 초대하세요</Text>

          <View style={styles.invitePanel}>
            <Text style={styles.inviteLabel}>초대 코드</Text>
            <Text style={styles.inviteCode}>{inviteCode}</Text>
            <View style={styles.inviteActions}>
              <SecondaryButton label="코드 복사" onPress={() => {}} />
              <PrimaryButton label="공유하기" onPress={() => {}} />
            </View>
          </View>

          <PrimaryButton
            label="우리집으로 가기"
            onPress={() => {
              setRooms(rooms.map(({ position: _position, ...room }) => room));
              navigation.navigate('CleanlinessStandard');
            }}
          />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <Header title="나만의 공간 만들기" subtitle="원하는 공간을 자유롭게 추가하세요" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.gridCard}>
          <View style={styles.grid}>
            {Array.from({ length: gridRows * GRID_COLS }, (_, index) => {
              const row = Math.floor(index / GRID_COLS);
              const col = index % GRID_COLS;
              const room = rooms.find((item) => item.position.row === row && item.position.col === col);

              return (
                <View key={`${row}-${col}`} style={styles.cell}>
                  {room ? (
                    <Pressable
                      style={[styles.roomBlock, { backgroundColor: `${room.color}40` }]}
                      onPress={() => removeRoom(room.id)}
                    >
                      <View style={styles.deleteBadge}>
                        <Feather name="x" size={12} color={colors.white} />
                      </View>
                      <MaterialCommunityIcons
                        name={roomTypes.find((item) => item.type === room.type)?.icon ?? 'home-outline'}
                        size={28}
                        color={room.color}
                      />
                      <Text style={[styles.roomName, { color: room.color }]}>{room.name}</Text>
                    </Pressable>
                  ) : (
                    <View style={styles.emptyCell}>
                      <Text style={styles.emptyPlus}>+</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
          <View style={styles.roomCountWrap}>
            <Text style={styles.roomCount}>
              총 <Text style={styles.roomCountStrong}>{rooms.length}</Text>개의 공간
            </Text>
            {rooms.length > 0 ? <Text style={styles.roomHint}>공간을 클릭하면 삭제됩니다</Text> : null}
          </View>
        </Card>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>공간 추가</Text>
          <View style={styles.addGrid}>
            {roomTypes.map((roomType) => {
              const count = rooms.filter((room) => room.type === roomType.type).length;
              return (
                <Pressable key={roomType.type} onPress={() => addRoom(roomType.type)}>
                  <Card style={styles.addCard}>
                    <View style={[styles.addIcon, { backgroundColor: `${roomType.color}60` }]}>
                      <MaterialCommunityIcons name={roomType.icon} size={24} color={roomType.color} />
                    </View>
                    <View style={styles.addTextWrap}>
                      <Text style={styles.addTitle}>{roomType.label}</Text>
                      <Text style={styles.addSubtitle}>{count > 0 ? `${count}개` : '추가하기'}</Text>
                    </View>
                    <Feather name="plus" size={18} color={colors.primary} />
                  </Card>
                </Pressable>
              );
            })}
          </View>
        </View>

        {rooms.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>추가된 공간</Text>
            <Card style={styles.listCard}>
              {rooms.map((room, index) => (
                <View key={room.id} style={[styles.listItem, index !== rooms.length - 1 && styles.listItemBorder]}>
                  <View style={styles.listLeft}>
                    <View style={[styles.listIcon, { backgroundColor: `${room.color}40` }]}>
                      <MaterialCommunityIcons
                        name={roomTypes.find((item) => item.type === room.type)?.icon ?? 'home-outline'}
                        size={18}
                        color={room.color}
                      />
                    </View>
                    <View>
                      <Text style={styles.listTitle}>{room.name}</Text>
                      <Text style={styles.listSubtitle}>
                        {roomTypes.find((item) => item.type === room.type)?.label}
                      </Text>
                    </View>
                  </View>
                  <Pressable onPress={() => removeRoom(room.id)}>
                    <Feather name="trash-2" size={16} color="#d05c5c" />
                  </Pressable>
                </View>
              ))}
            </Card>
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>공간을 추가해보세요!</Text>
          </View>
        )}

        <PrimaryButton
          label={rooms.length > 0 ? '집 생성 완료' : '최소 1개 이상 추가해주세요'}
          onPress={() => {
            if (!rooms.length) {
              Alert.alert('공간 추가', '최소 1개 이상의 공간을 추가해주세요!');
              return;
            }
            setShowCode(true);
          }}
          disabled={!rooms.length}
        />
      </ScrollView>
    </Screen>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 24,
    paddingBottom: 28,
  },
  codeCard: {
    alignItems: 'center',
    paddingVertical: 28,
    gap: 14,
  },
  codeIcon: {
    width: 72,
    height: 72,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.mint,
  },
  codeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text.primary,
  },
  codeSubtitle: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  invitePanel: {
    width: '100%',
    borderRadius: 22,
    padding: 20,
    backgroundColor: '#fff9f5',
    gap: 10,
  },
  inviteLabel: {
    fontSize: 13,
    color: colors.text.secondary,
  },
  inviteCode: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 4,
    color: colors.text.primary,
  },
  inviteActions: {
    gap: 10,
  },
  gridCard: {
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 18,
  },
  cell: {
    width: '30.8%',
    aspectRatio: 1,
  },
  emptyCell: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    backgroundColor: '#fffdfa',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyPlus: {
    fontSize: 28,
    color: '#d9d2ca',
  },
  roomBlock: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    position: 'relative',
  },
  deleteBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 20,
    height: 20,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d05c5c',
  },
  roomName: {
    fontSize: 11,
    fontWeight: '700',
  },
  roomCountWrap: {
    alignItems: 'center',
    gap: 6,
  },
  roomCount: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  roomCountStrong: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  roomHint: {
    fontSize: 12,
    color: colors.text.muted,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    marginBottom: 12,
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  addGrid: {
    gap: 10,
  },
  addCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTextWrap: {
    flex: 1,
  },
  addTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  addSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: colors.text.secondary,
  },
  listCard: {
    paddingVertical: 4,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  listItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#f4ede4',
  },
  listLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  listIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  listSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: colors.text.secondary,
  },
  emptyState: {
    paddingVertical: 18,
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 13,
    color: colors.text.muted,
  },
});

export default SelectLayoutScreen;
