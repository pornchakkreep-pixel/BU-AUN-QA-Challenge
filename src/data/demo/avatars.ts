import type {AvatarId, AvatarOption} from '../../types/quest';

export const AVATAR_OPTIONS: readonly AvatarOption[] = [
  {
    id: 'tiger',
    nameTh: 'เสือน้อยคุณภาพ',
    nameEn: 'Quality Tiger',
    taglineTh: 'แม่นยำ รวดเร็ว พร้อมคว้าชัย',
    accentHex: '#FF763B',
    surfaceTintHex: '#2B1F2D',
  },
  {
    id: 'fox',
    nameTh: 'จิ้งจอกครีเอทีฟ',
    nameEn: 'Creative Fox',
    taglineTh: 'ไหวพริบไว มองเกมขาด',
    accentHex: '#FFD166',
    surfaceTintHex: '#25263A',
  },
  {
    id: 'panda',
    nameTh: 'แพนด้าช่างคิด',
    nameEn: 'Smart Panda',
    taglineTh: 'นิ่ง สุขุม เก็บครบทุกข้อ',
    accentHex: '#B9C6DB',
    surfaceTintHex: '#1A2742',
  },
  {
    id: 'astronaut',
    nameTh: 'นักบินอวกาศ',
    nameEn: 'Quest Astronaut',
    taglineTh: 'ทะยานสู่มาตรฐานระดับสากล',
    accentHex: '#7457FF',
    surfaceTintHex: '#1F1E46',
  },
  {
    id: 'robot',
    nameTh: 'หุ่นยนต์ผู้ช่วย',
    nameEn: 'QA Bot',
    taglineTh: 'ประมวลผลไว ไม่มีพลาดเป้า',
    accentHex: '#3B66FF',
    surfaceTintHex: '#16244C',
  },
] as const;

export const VALID_AVATAR_IDS: readonly AvatarId[] = AVATAR_OPTIONS.map((item) => item.id);

export function isValidAvatarId(value: unknown): value is AvatarId {
  return typeof value === 'string' && VALID_AVATAR_IDS.includes(value as AvatarId);
}

export function getAvatarById(avatarId: string | null | undefined): AvatarOption | null {
  if (!avatarId || !isValidAvatarId(avatarId)) {
    return null;
  }
  return AVATAR_OPTIONS.find((item) => item.id === avatarId) ?? null;
}
