import { useSyncExternalStore } from 'react';

export type RoomType = 'room' | 'bathroom' | 'kitchen' | 'living' | 'balcony';

export type Room = {
  id: string;
  type: RoomType;
  name: string;
  color: string;
};

export type Member = {
  id: string;
  name: string;
  avatar: string;
  color: string;
};

export type NotificationItem = {
  id: string;
  type: 'success' | 'info' | 'reminder' | 'substitute';
  title: string;
  message: string;
  time: string;
  read: boolean;
  substituteData?: {
    requester: string;
    chore: string;
    reason: string;
  };
};

export type Chore = {
  id: string;
  title: string;
  assignee: string;
  completed: boolean;
  color: string;
  space?: string;
  frequency?: string;
  startDate?: string | null;
  endDate?: string | null;
};

type AppState = {
  homeName: string;
  memberCount: number;
  inviteCode: string;
  rooms: Room[];
  members: Member[];
  chores: Chore[];
  notifications: NotificationItem[];
};

const listeners = new Set<() => void>();

const roomMeta = {
  room: { label: '방', color: '#ffb3c6' },
  bathroom: { label: '화장실', color: '#b8d8f0' },
  kitchen: { label: '주방', color: '#b8e8d1' },
  living: { label: '거실', color: '#ffd4b8' },
  balcony: { label: '베란다', color: '#d4b5e8' },
} as const;

let state: AppState = {
  homeName: '우리집',
  memberCount: 4,
  inviteCode: 'ABC123',
  rooms: [
    { id: 'room-1', type: 'room', name: '방 1', color: '#ffb3c6' },
    { id: 'room-2', type: 'room', name: '방 2', color: '#d4b5e8' },
    { id: 'bathroom-1', type: 'bathroom', name: '화장실', color: '#b8d8f0' },
    { id: 'living-1', type: 'living', name: '거실', color: '#ffd4b8' },
    { id: 'kitchen-1', type: 'kitchen', name: '주방', color: '#b8e8d1' },
  ],
  members: [
    { id: 'm1', name: '문성원', avatar: '문', color: '#ffb3c6' },
    { id: 'm2', name: '김민수', avatar: '김', color: '#d4b5e8' },
    { id: 'm3', name: '이지은', avatar: '이', color: '#b8e8d1' },
    { id: 'm4', name: '박지민', avatar: '박', color: '#ffd4b8' },
  ],
  chores: [
    {
      id: '1',
      title: '설거지',
      assignee: '문성원',
      completed: false,
      color: '#ffb3c6',
      space: '주방',
      frequency: '매일',
    },
    {
      id: '2',
      title: '청소기 돌리기',
      assignee: '김민수',
      completed: true,
      color: '#b8e8d1',
      space: '거실',
      frequency: '주 2회',
    },
    {
      id: '3',
      title: '분리수거',
      assignee: '이지은',
      completed: false,
      color: '#d4b5e8',
      space: '주방',
      frequency: '주 1회',
    },
    {
      id: '4',
      title: '화장실 청소',
      assignee: '박지민',
      completed: false,
      color: '#ffd4b8',
      space: '화장실',
      frequency: '주 1회',
    },
  ],
  notifications: [
    {
      id: 'n1',
      type: 'reminder',
      title: '오늘 설거지 담당',
      message: '오늘 설거지를 담당하실 차례입니다.',
      time: '10분 전',
      read: false,
    },
    {
      id: 'n2',
      type: 'success',
      title: '청소 완료',
      message: '김민수님이 청소기 돌리기를 완료했습니다.',
      time: '1시간 전',
      read: true,
    },
    {
      id: 'n3',
      type: 'info',
      title: '새 구성원 추가',
      message: '박지민님이 우리집에 참여했습니다.',
      time: '어제',
      read: true,
    },
  ],
};

function emit() {
  listeners.forEach((listener) => listener());
}

export function useAppStore() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state
  );
}

export function setHomeDetails(homeName: string, memberCount: number) {
  state = { ...state, homeName, memberCount };
  emit();
}

export function setRooms(rooms: Room[]) {
  state = { ...state, rooms };
  emit();
}

export function toggleChore(id: string) {
  state = {
    ...state,
    chores: state.chores.map((chore) =>
      chore.id === id ? { ...chore, completed: !chore.completed } : chore
    ),
  };
  emit();
}

export function addChore(chore: Chore) {
  state = {
    ...state,
    chores: [chore, ...state.chores],
  };
  emit();
}

export function updateChore(id: string, patch: Partial<Chore>) {
  state = {
    ...state,
    chores: state.chores.map((chore) => (chore.id === id ? { ...chore, ...patch } : chore)),
  };
  emit();
}

export function appendRoom(type: RoomType) {
  const meta = roomMeta[type];
  const count = state.rooms.filter((room) => room.type === type).length + 1;

  state = {
    ...state,
    rooms: [
      ...state.rooms,
      {
        id: `${type}-${Date.now()}`,
        type,
        name: type === 'bathroom' || type === 'kitchen' || type === 'living' || type === 'balcony'
          ? count === 1 ? meta.label : `${meta.label} ${count}`
          : `${meta.label} ${count}`,
        color: meta.color,
      },
    ],
  };
  emit();
}

export function addSubstituteRequest(requester: string, chore: string, reason: string) {
  state = {
    ...state,
    notifications: [
      {
        id: `sub-${Date.now()}`,
        type: 'substitute',
        title: '대타 요청',
        message: `${requester}님이 오늘 ${chore} 대타를 요청했습니다.`,
        time: '방금 전',
        read: false,
        substituteData: {
          requester,
          chore,
          reason,
        },
      },
      ...state.notifications,
    ],
  };
  emit();
}

export function markNotificationRead(id: string) {
  state = {
    ...state,
    notifications: state.notifications.map((item) =>
      item.id === id ? { ...item, read: true } : item
    ),
  };
  emit();
}
