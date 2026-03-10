import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useMemo, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '../components/shared/ui';
import { appendRoom, toggleChore, updateChore, useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';

const frequencies = ['매일', '주 1회', '주 2회', '주 3회', '월 1회'];
const frequencyPresets = [
  { id: 'daily', label: '매일' },
  { id: 'weekly', label: '주 1회' },
  { id: 'twice', label: '주 2회' },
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

function getIcon(type: string) {
  switch (type) {
    case 'bathroom':
      return 'shower';
    case 'kitchen':
      return 'silverware-fork-knife';
    case 'living':
      return 'sofa-outline';
    case 'balcony':
      return 'flower-outline';
    default:
      return 'bed-queen-outline';
  }
}

const SpaceScreen = () => {
  const { rooms, chores, members } = useAppStore();
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [editingChoreId, setEditingChoreId] = useState<string | null>(null);
  const [showAddSpaceModal, setShowAddSpaceModal] = useState(false);
  const [showSpaceSettingModal, setShowSpaceSettingModal] = useState(false);
  const [editChoreTitle, setEditChoreTitle] = useState('');
  const [editChoreSpace, setEditChoreSpace] = useState('');
  const [editChoreAssignee, setEditChoreAssignee] = useState('');
  const [editChoreFrequency, setEditChoreFrequency] = useState('');
  const [showFrequencyModal, setShowFrequencyModal] = useState(false);
  const [selectedFrequencyType, setSelectedFrequencyType] = useState('daily');
  const [selectedFrequencyDays, setSelectedFrequencyDays] = useState<string[]>([]);

  const roomWithChores = useMemo(
    () =>
      rooms.map((room) => ({
        ...room,
        chores: chores.filter((chore) => (chore.space ?? '').includes(room.name.split(' ')[0])),
      })),
    [rooms, chores]
  );

  const selectedRoom = roomWithChores.find((room) => room.id === selectedRoomId) ?? null;
  const editingChore = chores.find((chore) => chore.id === editingChoreId) ?? null;

  const handleOpenEditChore = (choreId: string) => {
    const chore = chores.find((c) => c.id === choreId);
    if (chore) {
      setEditingChoreId(choreId);
      setEditChoreTitle(chore.title);
      setEditChoreSpace(chore.space || '');
      setEditChoreAssignee(chore.assignee);
      setEditChoreFrequency(chore.frequency || '매일');
    }
  };

  const handleSaveEditChore = () => {
    if (editingChoreId) {
      updateChore(editingChoreId, {
        title: editChoreTitle,
        space: editChoreSpace,
        assignee: editChoreAssignee,
        frequency: editChoreFrequency,
      });
      setEditingChoreId(null);
    }
  };

  return (
    <Screen scroll>
      <View style={styles.header}>
        <Text style={styles.title}>공간별 관리</Text>
        <Text style={styles.subtitle}>우리집을 공간별로 관리해요</Text>
      </View>

      <Card style={styles.houseCard}>
        <Text style={styles.houseLabel}>우리집 공간</Text>
        <View style={styles.roof} />
        <View style={styles.grid}>
          {roomWithChores.map((room) => {
            const doneCount = room.chores.filter((chore) => chore.completed).length;
            const active = selectedRoom?.id === room.id;
            return (
              <Pressable
                key={room.id}
                onPress={() => setSelectedRoomId(room.id)}
                style={[styles.spaceTile, active && styles.spaceTileActive]}
              >
                <View style={[styles.spaceIcon, { backgroundColor: `${room.color}55` }]}>
                  <MaterialCommunityIcons name={getIcon(room.type)} size={24} color={room.color} />
                </View>
                <Text style={styles.spaceName}>{room.name}</Text>
                <Text style={styles.spaceMeta}>
                  {doneCount}/{room.chores.length || 0}
                </Text>
              </Pressable>
            );
          })}

          <Pressable style={styles.addSpaceTile} onPress={() => setShowAddSpaceModal(true)}>
            <View style={styles.addSpaceIcon}>
              <Feather name="plus" size={22} color={colors.primary} />
            </View>
            <Text style={styles.spaceName}>공간 추가</Text>
          </Pressable>
        </View>
      </Card>

      {selectedRoom ? (
        <Card>
          <View style={styles.detailHeader}>
            <View>
              <Text style={styles.detailTitle}>{selectedRoom.name}</Text>
              <Text style={styles.detailSubtitle}>{selectedRoom.chores.length}개의 집안일</Text>
            </View>
            <Pressable
              style={styles.moreMenu}
              onPress={() => setShowSpaceSettingModal(true)}
            >
              <Feather name="more-vertical" size={18} color={colors.text.secondary} />
            </Pressable>
          </View>
          <View style={styles.detailList}>
            {selectedRoom.chores.length ? (
              selectedRoom.chores.map((chore) => (
                <View key={chore.id} style={styles.detailItem}>
                  <View style={styles.detailMain}>
                    <Text style={styles.detailItemTitle}>{chore.title}</Text>
                    <Text style={styles.detailItemSub}>{chore.assignee} · {chore.frequency ?? '매일'}</Text>
                  </View>
                  <Pressable onPress={() => toggleChore(chore.id)}>
                    <Text style={[styles.statusLabel, chore.completed ? styles.statusDone : styles.statusPending]}>
                      {chore.completed ? '완료' : '미완료'}
                    </Text>
                  </Pressable>
                </View>
              ))
            ) : (
              <View style={styles.emptyPanel}>
                <Text style={styles.emptyTitle}>아직 집안일이 없습니다</Text>
                <Text style={styles.emptyText}>이 공간에 집안일을 추가해보세요</Text>
              </View>
            )}
          </View>
        </Card>
      ) : (
        <Card style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>공간을 선택해보세요</Text>
          <Text style={styles.emptyText}>선택하면 누가 어떤 집안일을 맡았는지, 완료/미완료 상태와 수정 기능이 나타납니다.</Text>
        </Card>
      )}

      {/* 공간 설정 모달 */}
      <Modal visible={showSpaceSettingModal} transparent animationType="fade" onRequestClose={() => setShowSpaceSettingModal(false)}>
        <Pressable style={styles.overlay} onPress={() => setShowSpaceSettingModal(false)}>
          <Pressable style={styles.spaceSettingModalCard} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{selectedRoom?.name} 설정</Text>
              <Pressable onPress={() => setShowSpaceSettingModal(false)}>
                <Feather name="x" size={24} color={colors.text.primary} />
              </Pressable>
            </View>

            <ScrollView style={styles.settingList} showsVerticalScrollIndicator={false}>
              {selectedRoom?.chores.map((chore) => (
                <Pressable
                  key={chore.id}
                  style={styles.settingItem}
                  onPress={() => {
                    setShowSpaceSettingModal(false);
                    handleOpenEditChore(chore.id);
                  }}
                >
                  <View style={styles.settingItemLeft}>
                    <Text style={styles.settingItemTitle}>{chore.title}</Text>
                    <Text style={styles.settingItemSub}>{chore.assignee} · {chore.frequency}</Text>
                  </View>
                  <Feather name="chevron-right" size={18} color={colors.text.secondary} />
                </Pressable>
              ))}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>

      {/* 집안일 수정 모달 */}
      <Modal visible={!!editingChoreId} transparent animationType="fade" onRequestClose={() => setEditingChoreId(null)}>
        <Pressable style={styles.overlay} onPress={() => setEditingChoreId(null)}>
          <Pressable style={styles.editModalCard} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>집안일 수정</Text>
              <Pressable onPress={() => setEditingChoreId(null)}>
                <Feather name="x" size={24} color={colors.text.primary} />
              </Pressable>
            </View>

            <ScrollView style={styles.editForm} showsVerticalScrollIndicator={false}>
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>집안일 이름</Text>
                <View style={styles.textInput}>
                  <Text style={styles.textInputValue}>{editChoreTitle}</Text>
                </View>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>공간</Text>
                <Pressable style={styles.selectBox}>
                  <Text style={styles.selectBoxText}>{editChoreSpace}</Text>
                  <Feather name="chevron-down" size={16} color={colors.text.secondary} />
                </Pressable>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>담당자</Text>
                <View style={styles.memberGrid}>
                  {members.map((member) => (
                    <Pressable
                      key={member.id}
                      style={[styles.memberSelect, editChoreAssignee === member.name && styles.memberSelectActive]}
                      onPress={() => setEditChoreAssignee(member.name)}
                    >
                      <View style={[styles.memberSelectAvatar, { backgroundColor: member.color }]}>
                        <Text style={styles.memberSelectAvatarText}>{member.avatar}</Text>
                      </View>
                      <Text style={styles.memberSelectName}>{member.name}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>주기 설정</Text>
                <Pressable
                  style={styles.frequencyDropdownButton}
                  onPress={() => setShowFrequencyModal(true)}
                >
                  <Text style={styles.frequencyDropdownText}>{editChoreFrequency}</Text>
                  <Feather name="chevron-down" size={18} color={colors.text.secondary} />
                </Pressable>
              </View>
            </ScrollView>

            <Pressable style={styles.saveButton} onPress={handleSaveEditChore}>
              <Text style={styles.saveButtonText}>저장하기</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>

      {/* 주기 설정 모달 */}
      <Modal visible={showFrequencyModal} transparent animationType="slide" onRequestClose={() => setShowFrequencyModal(false)}>
        <View style={styles.frequencyModalOverlay}>
          <Pressable style={styles.frequencyModalBackdrop} onPress={() => setShowFrequencyModal(false)} />
          <View style={styles.frequencyModalContent}>
            <View style={styles.frequencyModalHeader}>
              <Text style={styles.frequencyModalTitle}>주기 설정</Text>
              <Pressable onPress={() => setShowFrequencyModal(false)}>
                <Feather name="x" size={20} color={colors.text.primary} />
              </Pressable>
            </View>

            <Text style={styles.frequencyModalSectionTitle}>일정</Text>
            <View style={styles.frequencyModalList}>
              {frequencyPresets.map((preset) => {
                const active = preset.id === selectedFrequencyType;
                return (
                  <Pressable
                    key={preset.id}
                    style={[styles.frequencyModalOption, active && styles.frequencyModalOptionActive]}
                    onPress={() => setSelectedFrequencyType(preset.id)}
                  >
                    <Text style={[styles.frequencyModalOptionText, active && styles.frequencyModalOptionTextActive]}>
                      {preset.label}
                    </Text>
                    {active && <Feather name="check" size={18} color={colors.primary} />}
                  </Pressable>
                );
              })}
            </View>

            {selectedFrequencyType === 'custom-days' && (
              <View style={styles.customDaysBox}>
                <Text style={styles.customDaysTitle}>반복 요일</Text>
                <View style={styles.daysRow}>
                  {weekDays.map((day) => {
                    const active = selectedFrequencyDays.includes(day.id);
                    return (
                      <Pressable
                        key={day.id}
                        style={[styles.dayChip, active && styles.dayChipActive]}
                        onPress={() => {
                          setSelectedFrequencyDays((current) =>
                            current.includes(day.id)
                              ? current.filter((id) => id !== day.id)
                              : [...current, day.id]
                          );
                        }}
                      >
                        <Text style={[styles.dayChipText, active && styles.dayChipTextActive]}>
                          {day.short}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            <Pressable
              style={[styles.frequencyModalApplyButton, selectedFrequencyType === 'custom-days' && selectedFrequencyDays.length === 0 && styles.frequencyModalApplyButtonDisabled]}
              onPress={() => {
                if (selectedFrequencyType === 'custom-days' && selectedFrequencyDays.length > 0) {
                  const label = selectedFrequencyDays
                    .map((id) => weekDays.find((day) => day.id === id)?.short)
                    .join(', ');
                  setEditChoreFrequency(`반복: ${label}`);
                } else {
                  const preset = frequencyPresets.find((item) => item.id === selectedFrequencyType);
                  setEditChoreFrequency(preset?.label ?? '매일');
                }
                setShowFrequencyModal(false);
              }}
              disabled={selectedFrequencyType === 'custom-days' && selectedFrequencyDays.length === 0}
            >
              <Text style={styles.frequencyModalApplyButtonText}>적용</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* 공간 추가 모달 */}
      <Modal visible={showAddSpaceModal} transparent animationType="fade" onRequestClose={() => setShowAddSpaceModal(false)}>
        <Pressable style={styles.overlay} onPress={() => setShowAddSpaceModal(false)}>
          <Pressable style={styles.addModalCard} onPress={() => {}}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>공간 유형 선택</Text>
              <Pressable onPress={() => setShowAddSpaceModal(false)}>
                <Feather name="x" size={24} color={colors.text.primary} />
              </Pressable>
            </View>
            {[
              { type: 'room', label: '방', icon: 'bed-queen-outline' },
              { type: 'bathroom', label: '화장실', icon: 'shower' },
              { type: 'kitchen', label: '주방', icon: 'silverware-fork-knife' },
              { type: 'living', label: '거실', icon: 'sofa-outline' },
              { type: 'balcony', label: '베란다', icon: 'flower-outline' },
            ].map((item) => (
              <Pressable
                key={item.type}
                style={styles.addModalAction}
                onPress={() => {
                  appendRoom(item.type as any);
                  setShowAddSpaceModal(false);
                }}
              >
                <View style={styles.addModalActionRow}>
                  <MaterialCommunityIcons name={item.icon as any} size={18} color={colors.primary} />
                  <Text style={styles.addModalActionLabel}>{item.label}</Text>
                </View>
              </Pressable>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 20,
    backgroundColor: colors.white,
    marginHorizontal: -20,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text.primary,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: colors.text.secondary,
  },
  houseCard: {
    marginBottom: 18,
    overflow: 'hidden',
  },
  houseLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: 12,
  },
  roof: {
    alignSelf: 'center',
    width: 0,
    height: 0,
    borderLeftWidth: 42,
    borderRightWidth: 42,
    borderBottomWidth: 26,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#f5dbe2',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  spaceTile: {
    width: '47%',
    borderRadius: 22,
    padding: 16,
    backgroundColor: '#fffaf8',
    borderWidth: 1,
    borderColor: colors.border,
  },
  spaceTileActive: {
    borderColor: colors.primary,
    borderWidth: 2,
  },
  addSpaceTile: {
    width: '47%',
    borderRadius: 22,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fffaf8',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
  },
  addSpaceIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: '#fff1f4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  spaceIcon: {
    width: 46,
    height: 46,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  spaceName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
    textAlign: 'center',
  },
  spaceMeta: {
    marginTop: 6,
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text.primary,
  },
  detailSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: colors.text.secondary,
  },
  moreMenu: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#faf4f0',
  },
  detailList: {
    gap: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#faf7f3',
  },
  detailMain: {
    flex: 1,
  },
  detailItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  detailItemSub: {
    marginTop: 4,
    fontSize: 12,
    color: colors.text.secondary,
  },
  statusLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  statusDone: {
    color: '#55b86d',
  },
  statusPending: {
    color: '#d08a5a',
  },
  emptyCard: {
    alignItems: 'center',
  },
  emptyPanel: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  spaceSettingModalCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
    maxHeight: 500,
  },
  editModalCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
    maxHeight: '90%',
  },
  addModalCard: {
    width: '100%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text.primary,
  },
  settingList: {
    maxHeight: 300,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  settingItemLeft: {
    flex: 1,
  },
  settingItemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  settingItemSub: {
    fontSize: 12,
    color: colors.text.secondary,
    marginTop: 4,
  },
  editForm: {
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
  },
  textInput: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#f8f8f8',
  },
  textInputValue: {
    fontSize: 14,
    color: colors.text.primary,
  },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  selectBoxText: {
    fontSize: 14,
    color: colors.text.primary,
  },
  memberGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  memberSelect: {
    width: '48%',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: '#fafafa',
  },
  memberSelectActive: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}10`,
  },
  memberSelectAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  memberSelectAvatarText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.white,
  },
  memberSelectName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.primary,
  },
  frequencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  frequencyButton: {
    flex: 1,
    minWidth: '30%',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  frequencyButtonActive: {
    borderColor: colors.primary,
    backgroundColor: `${colors.primary}20`,
  },
  frequencyButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  frequencyButtonTextActive: {
    color: colors.primary,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
  addModalAction: {
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#faf7f3',
    marginBottom: 12,
  },
  addModalActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  addModalActionLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  frequencyDropdownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  frequencyDropdownText: {
    fontSize: 14,
    color: colors.text.primary,
  },
  frequencyModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  frequencyModalBackdrop: {
    flex: 1,
  },
  frequencyModalContent: {
    width: '100%',
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 40,
  },
  frequencyModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  frequencyModalTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text.primary,
  },
  frequencyModalSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 12,
  },
  frequencyModalList: {
    gap: 8,
    marginBottom: 16,
  },
  frequencyModalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#f8f8f8',
    borderWidth: 1,
    borderColor: colors.border,
  },
  frequencyModalOptionActive: {
    backgroundColor: `${colors.primary}20`,
    borderColor: colors.primary,
  },
  frequencyModalOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
  },
  frequencyModalOptionTextActive: {
    color: colors.primary,
  },
  customDaysBox: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#f8f8f8',
    marginBottom: 16,
  },
  customDaysTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 12,
  },
  daysRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  dayChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
    minHeight: 36,
    justifyContent: 'center',
  },
  dayChipActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  dayChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  dayChipTextActive: {
    color: colors.white,
  },
  frequencyModalApplyButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frequencyModalApplyButtonDisabled: {
    backgroundColor: '#d0d0d0',
  },
  frequencyModalApplyButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
});

export default SpaceScreen;
