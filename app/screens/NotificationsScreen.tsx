import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '../components/shared/ui';
import { markNotificationRead, useAppStore } from '../state/app-store';
import { colors } from '../styles/colors';

const palette = {
  substitute: { bg: colors.pink, icon: 'user-check' as const },
  reminder: { bg: colors.peach, icon: 'alert-circle' as const },
  success: { bg: colors.mint, icon: 'check-circle' as const },
  info: { bg: colors.blue, icon: 'info' as const },
};

const NotificationsScreen = () => {
  const { notifications } = useAppStore();
  const unreadCount = notifications.filter((item) => !item.read).length;

  return (
    <Screen scroll>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>알림</Text>
          <Text style={styles.subtitle}>우리집의 모든 소식을 확인하세요</Text>
        </View>
        {unreadCount ? (
          <View style={styles.badge}>
            <Text style={styles.badgeLabel}>{unreadCount}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.list}>
        {notifications.map((notification) => {
          const config = palette[notification.type];
          return (
            <Card key={notification.id} style={[styles.itemCard, !notification.read && styles.itemCardUnread]}>
              <View style={[styles.itemIcon, { backgroundColor: `${config.bg}60` }]}>
                <Feather name={config.icon} size={18} color={colors.text.primary} />
              </View>
              <View style={styles.itemBody}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{notification.title}</Text>
                  {!notification.read ? <View style={styles.unreadDot} /> : null}
                </View>
                <Text style={styles.itemMessage}>{notification.message}</Text>
                <Text style={styles.itemTime}>{notification.time}</Text>
                {notification.type === 'substitute' && notification.substituteData && !notification.read ? (
                  <View style={styles.actions}>
                    <Pressable
                      onPress={() => markNotificationRead(notification.id)}
                      style={[styles.actionButton, styles.acceptButton]}
                    >
                      <Text style={styles.acceptLabel}>수락</Text>
                    </Pressable>
                    <Pressable onPress={() => markNotificationRead(notification.id)} style={styles.actionButton}>
                      <Text style={styles.rejectLabel}>거절</Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            </Card>
          );
        })}
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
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
  badge: {
    minWidth: 28,
    height: 28,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
  },
  badgeLabel: {
    color: colors.white,
    fontWeight: '700',
  },
  list: {
    gap: 12,
  },
  itemCard: {
    flexDirection: 'row',
    gap: 12,
  },
  itemCardUnread: {
    borderColor: colors.primary,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemBody: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  itemMessage: {
    marginTop: 6,
    fontSize: 14,
    lineHeight: 20,
    color: colors.text.secondary,
  },
  itemTime: {
    marginTop: 10,
    fontSize: 12,
    color: colors.text.muted,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  actionButton: {
    flex: 1,
    minHeight: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  acceptButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  acceptLabel: {
    color: colors.white,
    fontWeight: '700',
  },
  rejectLabel: {
    color: colors.text.primary,
    fontWeight: '700',
  },
});

export default NotificationsScreen;
