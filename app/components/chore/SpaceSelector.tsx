import React, { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

import { Card } from '../shared/ui';
import { appendRoom, type RoomType, useAppStore } from '../../state/app-store';
import { colors } from '../../styles/colors';

const roomMeta: Record<RoomType, { label: string; icon: keyof typeof MaterialCommunityIcons.glyphMap; color: string }> = {
  room: { label: '방', icon: 'bed-queen-outline', color: colors.pink },
  bathroom: { label: '화장실', icon: 'shower', color: colors.blue },
  kitchen: { label: '주방', icon: 'silverware-fork-knife', color: colors.mint },
  living: { label: '거실', icon: 'sofa-outline', color: colors.peach },
  balcony: { label: '베란다', icon: 'flower-outline', color: colors.lavender },
};

export function SpaceSelector({
  selectedSpace,
  onSelect,
}: {
  selectedSpace: string | null;
  onSelect: (spaceId: string) => void;
}) {
  const { rooms } = useAppStore();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <View style={styles.grid}>
        {rooms.map((room) => {
          const meta = roomMeta[room.type];
          const active = selectedSpace === room.id || selectedSpace === room.name;
          return (
            <Pressable
              key={room.id}
              onPress={() => onSelect(room.name)}
              style={[styles.tile, active && styles.tileActive]}
            >
              <View style={[styles.iconWrap, { backgroundColor: `${room.color}40` }]}>
                <MaterialCommunityIcons name={meta.icon} size={22} color={room.color} />
              </View>
              <Text style={styles.tileLabel}>{room.name}</Text>
            </Pressable>
          );
        })}

        <Pressable style={styles.addTile} onPress={() => setShowModal(true)}>
          <View style={styles.addIconWrap}>
            <Feather name="plus" size={22} color={colors.primary} />
          </View>
          <Text style={styles.tileLabel}>공간 추가</Text>
        </Pressable>
      </View>

      <Modal visible={showModal} transparent animationType="fade" onRequestClose={() => setShowModal(false)}>
        <Pressable style={styles.overlay} onPress={() => setShowModal(false)}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <Text style={styles.modalTitle}>공간 유형 선택</Text>
            <View style={styles.modalList}>
              {(Object.keys(roomMeta) as RoomType[]).map((type) => {
                const meta = roomMeta[type];
                return (
                  <Pressable
                    key={type}
                    style={styles.modalItem}
                    onPress={() => {
                      appendRoom(type);
                      setShowModal(false);
                    }}
                  >
                    <View style={[styles.iconWrap, { backgroundColor: `${meta.color}40` }]}>
                      <MaterialCommunityIcons name={meta.icon} size={20} color={meta.color} />
                    </View>
                    <Text style={styles.modalItemText}>{meta.label}</Text>
                  </Pressable>
                );
              })}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  tile: {
    width: '31%',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tileActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  tileLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.primary,
    textAlign: 'center',
  },
  addTile: {
    width: '31%',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
  addIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    backgroundColor: '#fff9f5',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    borderRadius: 24,
    padding: 22,
    backgroundColor: colors.white,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 16,
  },
  modalList: {
    gap: 10,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  modalItemText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text.primary,
  },
});
