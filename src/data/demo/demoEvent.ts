import type {EventDTO, QuizConfig} from '../../types/quest';

export const DEFAULT_DEMO_EVENT_ID = 'demo-aunqa-001';

/**
 * Primary demo event preserved from Module 01 baseline,
 * with questionCount expanded from 5 to 10 questions.
 */
export const demoEvent: EventDTO = {
  eventId: 'demo-aunqa-001',
  titleTh: 'AUN-QA Training — ตัวอย่างกิจกรรม',
  titleEn: 'AUN-QA Challenge',
  description: 'กิจกรรมส่งเสริมความรู้และการมีส่วนร่วมด้านการประกันคุณภาพการศึกษา',
  bannerUrl: null,
  speakerPublic: null,
  startAt: null,
  endAt: null,
  venue: null,
  attendanceModes: ['onsite', 'online'],
  registrationOpenAt: null,
  registrationCloseAt: null,
  competitionOpenAt: null,
  competitionCloseAt: null,
  status: 'draft',
  rankingStatus: 'not_started',
  published: false,
  quizConfig: {
    questionCount: 10,
    choicesPerQuestion: 4,
    timeLimitMs: 15000,
    baseScore: 125,
    maxBonus: 25,
  },
  privacyNoticeVersion: null,
  themeVersion: '1.0',
  gameCategory: 'AUN-QA Core',
  difficultyLabel: {
    th: 'ระดับพื้นฐาน • 10 ข้อ',
    en: 'Standard • 10 Questions',
    zh: '基础级 • 10 题',
  },
};

export const demoEvents: readonly EventDTO[] = [
  demoEvent,
  {
    eventId: 'demo-pdca-002',
    titleTh: 'PDCA Quality Sprint — เกมวงจรพัฒนาคุณภาพ',
    titleEn: 'PDCA Quality Sprint',
    description: 'เกมท้าทายความเร็วด้านวงจร Plan-Do-Check-Act และการปรับปรุงกระบวนการทำงานอย่างต่อเนื่อง',
    bannerUrl: null,
    speakerPublic: null,
    startAt: null,
    endAt: null,
    venue: null,
    attendanceModes: ['onsite', 'online'],
    registrationOpenAt: null,
    registrationCloseAt: null,
    competitionOpenAt: null,
    competitionCloseAt: null,
    status: 'draft',
    rankingStatus: 'not_started',
    published: false,
    quizConfig: {
      questionCount: 12,
      choicesPerQuestion: 4,
      timeLimitMs: 15000,
      baseScore: 125,
      maxBonus: 25,
    },
    privacyNoticeVersion: null,
    themeVersion: '1.0',
    gameCategory: 'PDCA Cycle',
    difficultyLabel: {
      th: 'ระดับกลาง • 12 ข้อ',
      en: 'Intermediate • 12 Questions',
      zh: '进阶级 • 12 题',
    },
  },
  {
    eventId: 'demo-edpex-003',
    titleTh: 'EdPEx Excellence Arena — เกมเกณฑ์คุณภาพการศึกษา',
    titleEn: 'EdPEx Excellence Arena',
    description: 'ประลองความรู้เกณฑ์ EdPEx 7 หมวด เพื่อยกระดับองค์กรสู่ความเป็นเลิศทางการศึกษา',
    bannerUrl: null,
    speakerPublic: null,
    startAt: null,
    endAt: null,
    venue: null,
    attendanceModes: ['onsite', 'online'],
    registrationOpenAt: null,
    registrationCloseAt: null,
    competitionOpenAt: null,
    competitionCloseAt: null,
    status: 'draft',
    rankingStatus: 'not_started',
    published: false,
    quizConfig: {
      questionCount: 15,
      choicesPerQuestion: 4,
      timeLimitMs: 20000,
      baseScore: 125,
      maxBonus: 25,
    },
    privacyNoticeVersion: null,
    themeVersion: '1.0',
    gameCategory: 'EdPEx 7 Categories',
    difficultyLabel: {
      th: 'ระดับท้าทาย • 15 ข้อ',
      en: 'Challenge • 15 Questions',
      zh: '挑战级 • 15 题',
    },
  },
  {
    eventId: 'demo-obe-004',
    titleTh: 'OBE & Curriculum Quest — เกมออกแบบผลลัพธ์การเรียนรู้',
    titleEn: 'OBE & Curriculum Quest',
    description: 'เกมเจาะลึก Outcome-Based Education (PLO/CLO), Constructive Alignment และการประเมินผลลัพธ์ผู้เรียน',
    bannerUrl: null,
    speakerPublic: null,
    startAt: null,
    endAt: null,
    venue: null,
    attendanceModes: ['onsite', 'online'],
    registrationOpenAt: null,
    registrationCloseAt: null,
    competitionOpenAt: null,
    competitionCloseAt: null,
    status: 'draft',
    rankingStatus: 'not_started',
    published: false,
    quizConfig: {
      questionCount: 20,
      choicesPerQuestion: 4,
      timeLimitMs: 15000,
      baseScore: 125,
      maxBonus: 25,
    },
    privacyNoticeVersion: null,
    themeVersion: '1.0',
    gameCategory: 'Outcome-Based Ed',
    difficultyLabel: {
      th: 'ระดับมาราธอน • 20 ข้อ',
      en: 'Marathon • 20 Questions',
      zh: '马拉松级 • 20 题',
    },
  },
];

export function computeMaxScore(quizConfig: QuizConfig): number {
  const count = Math.max(0, quizConfig.questionCount);
  const perQuestion = Math.max(0, quizConfig.baseScore) + Math.max(0, quizConfig.maxBonus);
  return count * perQuestion;
}

export function computeQuestionSeconds(quizConfig: QuizConfig): number {
  return Math.max(1, Math.round(quizConfig.timeLimitMs / 1000));
}
