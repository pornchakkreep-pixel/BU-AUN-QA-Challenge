import type {AvatarId, EventDTO, Locale} from '../types/quest';

export const SUPPORTED_LOCALES: readonly {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
}[] = [
  {code: 'th', shortLabel: 'ไทย', nativeLabel: 'ภาษาไทย'},
  {code: 'en', shortLabel: 'EN', nativeLabel: 'English'},
  {code: 'zh', shortLabel: '中文', nativeLabel: '简体中文'},
] as const;

export function isValidLocale(value: unknown): value is Locale {
  return value === 'th' || value === 'en' || value === 'zh';
}

export interface TranslationDictionary {
  skipToContent: string;
  demoBadge: string;
  demoShortBadge: string;
  demoNoticeBanner: string;
  offlineBanner: string;
  languageSelectorLabel: string;

  nav: {
    mainAriaLabel: string;
    menuAriaLabel: string;
    mobileAriaLabel: string;
    home: string;
    play: string;
    ranking: string;
    pass: string;
    avatarLabel: string;
    avatarUnselected: string;
    change: string;
    chooseAvatar: string;
    registerTitle: string;
    registerDesc: string;
    registerCta: string;
  };

  sound: {
    mutedLabel: string;
    unmutedLabel: string;
    mutedShort: string;
    unmutedShort: string;
    ariaMuted: string;
    ariaUnmuted: string;
    tooltip: string;
  };

  hero: {
    overline: string;
    supportingCopy: string;
    subCopy: string;
    primaryCta: string;
    secondaryCta: string;
    trophyAlt: string;
  };

  missionStats: {
    heading: string;
    subtitle: string;
    questionsTitle: string;
    questionsDetail: (choices: number) => string;
    timeTitle: string;
    timeDetail: string;
    maxXpTitle: string;
    maxXpDetail: (base: number, bonus: number) => string;
  };

  questCard: {
    overline: string;
    statusPending: string;
    title: string;
    summary: (count: number) => string;
    noticeTitle: string;
    noticeBody: (maxXp: number, seconds: number) => string;
    cta: string;
  };

  avatarSection: {
    heading: string;
    subtitle: string;
    manageLink: string;
    selectedBadge: string;
    currentLabel: (nameTh: string, nameEn: string) => string;
    unselectedLabel: string;
    savedFeedback: (name: string) => string;
    resetFeedback: string;
    storedHint: string;
    unavailableHint: string;
    resetBtn: string;
    radiogroupLabel: string;
  };

  avatarPage: {
    backHome: string;
    badge: string;
    overline: string;
    heading: string;
    description: string;
    previewLabel: string;
    unselected: string;
    nextPlayCta: string;
  };

  podium: {
    title: string;
    subtitle: string;
    demoLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    rankLabels: {
      1: string;
      2: string;
      3: string;
    };
    xpLabel: string;
    elapsedTime: (seconds: string) => string;
    viewAll: string;
    avatarAlt: (name: string) => string;
  };

  rankingList: {
    emptyTitle: string;
    emptyDesc: string;
    heading: string;
    totalCount: (count: number) => string;
    rankAria: (rank: number) => string;
  };

  rankingPage: {
    backHome: string;
    badge: string;
    rulesHeading: string;
    sortTitle: string;
    sortBody: string;
    provisionalTitle: string;
    provisionalBody: string;
  };

  eventCard: {
    overline: string;
    badge: string;
    pendingText: string;
    plannedModes: (modes: string) => string;
    speakerLabel: string;
    dateLabel: string;
    venueLabel: string;
    modeLabel: string;
    detailsBtn: string;
    registerBtn: string;
    bannerAlt: string;
  };

  eventPage: {
    backHome: string;
    eventIdBadge: (id: string) => string;
    loading: string;
    notFoundTitle: string;
    notFoundDesc: (id: string) => string;
    notFoundBtn: string;
    draftBadge: string;
    regClosedBadge: string;
    playBtn: string;
    registerBtn: string;
    regWindowLabel: string;
    compWindowLabel: string;
    rulesHeading: string;
    questionCountLabel: string;
    questionCountVal: (count: number) => string;
    timePerQuestionLabel: string;
    timePerQuestionVal: (sec: number) => string;
    scorePerQuestionLabel: string;
    scorePerQuestionVal: (base: number, bonus: number) => string;
    maxScoreLabel: string;
  };

  playPage: {
    backHome: string;
    badge: string;
    overline: string;
    heading: string;
    description: string;
    avatarReadyLabel: string;
    avatarUnselected: string;
    changeAvatar: string;
    practiceOverline: string;
    practiceBadge: string;
    practiceTitle: string;
    practiceDesc: string;
    practiceBullets: readonly string[];
    practiceBtn: string;
    officialOverline: string;
    officialBadge: string;
    officialTitle: string;
    officialDesc: string;
    officialBullets: readonly string[];
    officialBtn: string;
    rulesHeading: string;
    rule1Title: string;
    rule1Body: (count: number, choices: number, sec: number) => string;
    rule2Title: string;
    rule2Body: (base: number, bonus: number, maxScore: number) => string;
    rule3Title: string;
    rule3Body: string;
    serverTimerNote: string;
  };

  registerPage: {
    backHome: string;
    badge: string;
    overline: string;
    heading: string;
    sampleEventPrefix: string;
    noticeTitle: string;
    noticeBody: string;
    fieldsHeading: string;
    plannedFields: readonly string[];
    detailsBtn: string;
    homeBtn: string;
  };

  passPage: {
    backHome: string;
    badge: string;
    overline: string;
    heading: string;
    description: string;
    qrNotice: string;
    registerBtn: string;
    detailsBtn: string;
  };

  notFoundPage: {
    overline: string;
    heading: string;
    description: (path: string) => string;
    homeBtn: string;
  };

  sessionRecovery: {
    overline: string;
    quizHeading: string;
    resultHeading: string;
    description: (sessionId: string) => string;
    reason: string;
    playBtn: string;
    homeBtn: string;
  };

  failClosed: {
    overline: string;
    heading: string;
    description: string;
    missingKeysLabel: string;
    actionHint: string;
  };

  states: {
    loadingDefault: string;
    loadingArena: string;
    loadingRanking: string;
    errorTitle: string;
    retryBtn: string;
    missingEventTitle: string;
    missingEventDesc: string;
    reloadBtn: string;
    genericLoadError: string;
  };

  footer: {
    orgTitle: string;
    orgSubtitle: string;
    statusLine: string;
    privacyTitle: string;
    privacyBody: string;
  };

  avatars: Record<AvatarId, {name: string; tagline: string}>;
  gameCatalog: {
    overline: string;
    heading: string;
    subtitle: (gameCount: number, totalQuestions: number) => string;
    activeBadge: string;
    selectBtn: string;
    selectedBtn: string;
    questionsUnit: (count: number) => string;
    secondsUnit: (sec: number) => string;
    maxXpUnit: (xp: number) => string;
  };
  sampleQuestions: {
    overline: string;
    heading: string;
    badge: string;
    disclaimer: string;
    topicLabel: string;
    questionPrefix: (order: number) => string;
    showAllBtn: (count: number) => string;
    showLessBtn: (shown: number) => string;
    emptyMessage: string;
  };
  demoEventLocale: {
    title: string;
    description: string;
  };
  demoEventsLocale: Record<string, {title: string; description: string}>;
  demoUnits: Record<string, string>;
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  th: {
    skipToContent: 'ข้ามไปยังเนื้อหาหลัก',
    demoBadge: 'DEMO / ตัวอย่างระบบ',
    demoShortBadge: 'DEMO',
    demoNoticeBanner: 'โหมดทดลองใช้งาน — คะแนนไม่ใช้แข่งขันชิงรางวัลและยังไม่รับลงทะเบียนจริง',
    offlineBanner: 'ขณะนี้อุปกรณ์ออฟไลน์ — แสดงข้อมูลตัวอย่างที่โหลดไว้ในเซสชันปัจจุบัน',
    languageSelectorLabel: 'เลือกภาษา',

    nav: {
      mainAriaLabel: 'แถบนำทางหลัก',
      menuAriaLabel: 'เมนูหลัก',
      mobileAriaLabel: 'เมนูนำทางบนมือถือ',
      home: 'หน้าหลัก',
      play: 'เข้าสู่เกม',
      ranking: 'อันดับคะแนน',
      pass: 'บัตรเข้างาน',
      avatarLabel: 'อวตารของคุณ',
      avatarUnselected: 'ยังไม่ได้เลือก',
      change: 'เปลี่ยน',
      chooseAvatar: 'เลือกอวตาร',
      registerTitle: 'JOIN THE EXPERIENCE',
      registerDesc: 'สำรวจขั้นตอนการลงทะเบียนอบรม AUN-QA (เปิดใช้งานจริงใน Module 05)',
      registerCta: 'ลงทะเบียนอบรม',
    },

    sound: {
      mutedLabel: 'เสียงเกม: ปิด (ค่าเริ่มต้น)',
      unmutedLabel: 'เสียงเกม: เปิดไว้ล่วงหน้า',
      mutedShort: 'ปิดเสียง',
      unmutedShort: 'เปิดเสียง',
      ariaMuted: 'ตั้งค่าเสียงเกมในอนาคต: ปิดเสียงอยู่ (กดเพื่อเปิดเสียงสำหรับ Module 02)',
      ariaUnmuted: 'ตั้งค่าเสียงเกมในอนาคต: เปิดเสียงไว้ (กดเพื่อปิดเสียง)',
      tooltip: 'บันทึกการตั้งค่าเสียงไว้สำหรับระบบเกมใน Module 02 (Module 01 ยังไม่มีเสียงประกอบ)',
    },

    hero: {
      overline: 'THE AUN-QA CHALLENGE',
      supportingCopy: 'ท้าพลังความรู้ของคุณ พิชิตคะแนน ชิงรางวัล TOP 3!',
      subCopy:
        'สนามประลองความรู้ด้านการประกันคุณภาพการศึกษา AUN-QA ของชาวมหาวิทยาลัยกรุงเทพ เลือกอวตารที่ใช่ ศึกษาเกณฑ์กติกา และเตรียมพร้อมลงสนามจริง',
      primaryCta: 'START YOUR QUEST — เริ่มความท้าทาย',
      secondaryCta: 'JOIN THE EXPERIENCE — ลงทะเบียนอบรม',
      trophyAlt: 'ภาพประกอบถ้วยรางวัล 3 มิติประจำการแข่งขัน BU Quality Quest',
    },

    missionStats: {
      heading: 'กติกาสนามประลอง (Mission Rules)',
      subtitle: 'อ้างอิงจากค่าตั้งต้นของรอบกิจกรรมตัวอย่าง',
      questionsTitle: 'จำนวนคำถามต่อรอบ',
      questionsDetail: (choices) => `${choices} ตัวเลือกต่อข้อ`,
      timeTitle: 'เวลาจำกัดต่อข้อ',
      timeDetail: 'ตอบไวรับโบนัสความเร็วเพิ่ม',
      maxXpTitle: 'คะแนนสูงสุดที่เป็นไปได้',
      maxXpDetail: (base, bonus) => `ฐาน ${base} + โบนัสสูงสุด ${bonus}/ข้อ`,
    },

    questCard: {
      overline: 'YOUR NEXT QUEST',
      statusPending: 'ยังไม่เปิดการแข่งขันจริง',
      title: 'AUN-QA Speed Challenge',
      summary: (count) => `${count} ข้อ • ตอบไว • รับโบนัสคะแนน`,
      noticeTitle: 'สถานะระบบทดสอบ (Module 01)',
      noticeBody: (maxXp, seconds) =>
        `ระบบตอบคำถามฝึกซ้อม (Practice) จะเปิดให้เล่นใน Module 02 และการแข่งขันจริง ชิงสูงสุด ${maxXp} XP (${seconds} วินาที/ข้อ) จะเปิดหลังเชื่อมต่อระบบยืนยันอีเมล BU`,
      cta: 'ดูรายละเอียดโหมดการเล่น',
    },

    avatarSection: {
      heading: 'เลือกอวตารประจำตัว (Choose Your Avatar)',
      subtitle: 'เลือกตัวละครทั้ง 5 แบบได้ทันทีโดยไม่ต้องสมัครสมาชิก ระบบจะจำค่าไว้ในอุปกรณ์ของคุณ',
      manageLink: 'หน้าจัดการอวตาร',
      selectedBadge: 'เลือกอยู่',
      currentLabel: (nameTh, nameEn) => `อวตารปัจจุบัน: ${nameTh} (${nameEn})`,
      unselectedLabel: 'ยังไม่ได้เลือกอวตาร — เลือกตัวละครด้านบนได้ทันทีโดยไม่ต้องสมัครสมาชิก',
      savedFeedback: (name) => `เลือกอวตาร "${name}" แล้ว และบันทึกไว้ในอุปกรณ์นี้`,
      resetFeedback: 'รีเซ็ตการเลือกอวตารกลับเป็นค่าเริ่มต้นแล้ว',
      storedHint: 'การตั้งค่าจะถูกจดจำไว้ในอุปกรณ์นี้สำหรับหน้าแรกและหน้าเตรียมเข้าเล่น',
      unavailableHint: 'เบราว์เซอร์จำกัดการจัดเก็บข้อมูลถาวร ระบบจะจำค่าเฉพาะระหว่างเปิดหน้านี้',
      resetBtn: 'ล้างการเลือก',
      radiogroupLabel: 'เลือกอวตารตัวละครสำหรับเล่นเกม',
    },

    avatarPage: {
      backHome: 'กลับหน้าหลัก',
      badge: 'บันทึกเฉพาะในอุปกรณ์นี้ • ไม่ต้องสมัครสมาชิก',
      overline: 'CHOOSE YOUR AVATAR',
      heading: 'เลือกอวตารประจำตัวของคุณ',
      description:
        'อวตารที่คุณเลือกจะแสดงบนแถบเมนูและหน้าเตรียมตัวเข้าสู่โหมดแข่งขัน สามารถเปลี่ยนหรือล้างค่าได้ตลอดเวลาโดยไม่เก็บข้อมูลส่วนตัว',
      previewLabel: 'ตัวอย่างการแสดงผล',
      unselected: 'ยังไม่ได้เลือก',
      nextPlayCta: 'ไปหน้าเตรียมความพร้อม (Play)',
    },

    podium: {
      title: 'Hall of Fame',
      subtitle: 'อันดับตัวอย่าง Top 3 สำหรับแสดงรูปแบบแท่นรับรางวัล',
      demoLabel: 'DEMO RANKING — คะแนนสมมติ ไม่ใช่ผลการแข่งขันจริง',
      emptyTitle: 'ยังไม่มีรายการอันดับตัวอย่าง',
      emptyDesc: 'เมื่อมีข้อมูลผู้เข้าแข่งขันในรอบกิจกรรม อันดับ Top 3 จะแสดงที่แท่นรับรางวัลนี้',
      rankLabels: {
        1: 'อันดับ 1 • GOLD',
        2: 'อันดับ 2 • SILVER',
        3: 'อันดับ 3 • BRONZE',
      },
      xpLabel: 'XP (ข้อมูลจำลอง)',
      elapsedTime: (seconds) => `เวลารวม ${seconds}s`,
      viewAll: 'ดูอันดับทั้งหมด',
      avatarAlt: (name) => `อวตารของ ${name}`,
    },

    rankingList: {
      emptyTitle: 'ยังไม่มีข้อมูลอันดับ',
      emptyDesc: 'รายการอันดับจะแสดงผลเมื่อมีคะแนนตัวอย่างหรือผลการแข่งขันที่ผ่านการตรวจสอบ',
      heading: 'ตารางอันดับ (ข้อมูลจำลอง)',
      totalCount: (count) => `ทั้งหมด ${count} รายการ`,
      rankAria: (rank) => `อันดับที่ ${rank}`,
    },

    rankingPage: {
      backHome: 'กลับหน้าหลัก',
      badge: 'ข้อมูลจำลอง (Module 01) • กระดานจริงเปิดใน Module 04',
      rulesHeading: 'เกณฑ์การจัดอันดับและสถานะผลรางวัล',
      sortTitle: 'ลำดับการเรียงคะแนน (Deterministic Sort)',
      sortBody:
        '1) คะแนนรวมสูงสุด (totalScore DESC) → 2) เวลารวมน้อยที่สุด (totalElapsedMs ASC) → 3) เวลาที่ทำภารกิจเสร็จสิ้นก่อน (finishedAt ASC) → 4) รหัสรายการ (entryId ASC)',
      provisionalTitle: 'อันดับชั่วคราว vs ผู้ชนะอย่างเป็นทางการ',
      provisionalBody:
        'เมื่อเปิดระบบจริงใน Module 04 อันดับระหว่างแข่งขันจะเป็น “อันดับชั่วคราว (Provisional)” และต้องผ่านการตรวจสอบสิทธิ์ลงทะเบียนและการรับรองจากผู้จัดงานก่อนประกาศผลอย่างเป็นทางการ',
    },

    eventCard: {
      overline: 'EVENT SHOWCASE',
      badge: 'ยังไม่เปิดรับสมัครจริง • ตัวอย่างกิจกรรม',
      pendingText: 'รอประกาศรายละเอียด',
      plannedModes: (modes) => `${modes} (รูปแบบที่วางแผนไว้)`,
      speakerLabel: 'วิทยากร',
      dateLabel: 'วันและเวลา',
      venueLabel: 'สถานที่',
      modeLabel: 'รูปแบบเข้าร่วม',
      detailsBtn: 'ดูรายละเอียดกิจกรรม',
      registerBtn: 'ดูขั้นตอนลงทะเบียน (Module 05)',
      bannerAlt: 'ภาพประกอบกิจกรรม AUN-QA Training',
    },

    eventPage: {
      backHome: 'กลับหน้าหลัก The Arena',
      eventIdBadge: (id) => `รหัสกิจกรรมตัวอย่าง: ${id}`,
      loading: 'กำลังโหลดรายละเอียดกิจกรรม...',
      notFoundTitle: 'ไม่พบกิจกรรมที่ระบุ',
      notFoundDesc: (id) => `ไม่พบข้อมูลกิจกรรมรหัส "${id}" ในชุดข้อมูลตัวอย่างของ Module 01`,
      notFoundBtn: 'กลับหน้าหลัก',
      draftBadge: 'ตัวอย่างกิจกรรม (Draft Preview)',
      regClosedBadge: 'ยังไม่เปิดลงทะเบียนจริง',
      playBtn: 'ดูโหมดการแข่งขัน',
      registerBtn: 'ดูขั้นตอนการลงทะเบียน',
      regWindowLabel: 'ช่วงเวลาลงทะเบียน',
      compWindowLabel: 'ช่วงเวลาแข่งขันจริง',
      rulesHeading: 'กติกาและโครงสร้างคะแนนของกิจกรรม',
      questionCountLabel: 'จำนวนคำถาม',
      questionCountVal: (count) => `${count} ข้อ`,
      timePerQuestionLabel: 'เวลาต่อข้อ',
      timePerQuestionVal: (sec) => `${sec} วินาที`,
      scorePerQuestionLabel: 'คะแนนต่อข้อ',
      scorePerQuestionVal: (base, bonus) => `${base} + สูงสุด ${bonus}`,
      maxScoreLabel: 'คะแนนเต็มสูงสุด',
    },

    playPage: {
      backHome: 'กลับหน้าหลัก',
      badge: 'Module 01 • ยังไม่เปิดระบบจับเวลาและคลังคำถาม',
      overline: 'PLAY ARENA ENTRY',
      heading: 'เลือกรูปแบบการท้าทายความรู้ AUN-QA',
      description:
        'หน้านี้แสดงโครงสร้างของโหมดฝึกซ้อมและการแข่งขันจริงตาม Blueprint ระบบการตอบคำถามและจับเวลาจะเปิดให้ใช้งานตั้งแต่ Module 02 เป็นต้นไป',
      avatarReadyLabel: 'อวตารพร้อมลงสนาม',
      avatarUnselected: 'ยังไม่ได้เลือกอวตาร',
      changeAvatar: 'เปลี่ยนอวตาร',
      practiceOverline: 'MODE 01 • PRACTICE',
      practiceBadge: 'จะเปิดใช้งานใน Module 02',
      practiceTitle: 'โหมดฝึกซ้อม (Practice Mode)',
      practiceDesc:
        'ทดลองเล่นได้ไม่จำกัดรอบโดยไม่ต้องยืนยันตัวตน เหมาะสำหรับทบทวนความเข้าใจก่อนลงสนามจริง',
      practiceBullets: [
        'ใช้ชุดคำถามฝึกซ้อมแยกจากคลังข้อสอบจริง พร้อมคำอธิบายเฉลยท้ายเกม',
        'ไม่ต้องกรอกอีเมลหรือข้อมูลส่วนบุคคล',
        'คะแนนโหมดฝึกซ้อมจะไม่ถูกส่งขึ้นกระดานอันดับทางการ',
      ],
      practiceBtn: 'ยังไม่เปิดให้เล่นใน Module 01 (พร้อมใน Module 02)',
      officialOverline: 'MODE 02 • OFFICIAL CHALLENGE',
      officialBadge: 'จะเปิดใช้งานใน Modules 03–05',
      officialTitle: 'โหมดแข่งขันชิงรางวัล (Official Challenge)',
      officialDesc:
        'สำหรับอาจารย์ เจ้าหน้าที่ และนักศึกษามหาวิทยาลัยกรุงเทพ เพื่อชิงอันดับ Top 3',
      officialBullets: [
        'จำกัดสิทธิ์ 1 รอบต่ออีเมลมหาวิทยาลัยที่ยืนยันแล้ว (@bu.ac.th / @bumail.net)',
        'จับเวลาและคำนวณคะแนนฝั่งเซิร์ฟเวอร์เพื่อความโปร่งใส',
        'ต้องลงทะเบียนเข้าร่วมกิจกรรมภายในเวลาที่กำหนดจึงมีสิทธิ์รับรางวัล',
      ],
      officialBtn: 'ต้องเชื่อมต่อระบบยืนยันตัวตนใน Modules 03–05',
      rulesHeading: 'กติกาการคิดคะแนน Speed Challenge',
      rule1Title: '1. โครงสร้างคำถาม',
      rule1Body: (count, choices, sec) =>
        `จำนวน ${count} ข้อ • ข้อละ ${choices} ตัวเลือก • จำกัดเวลาข้อละ ${sec} วินาที`,
      rule2Title: '2. คะแนนฐานและโบนัสความไว',
      rule2Body: (base, bonus, maxScore) =>
        `ตอบถูกได้ฐาน ${base} คะแนน + โบนัสความไวสูงสุด ${bonus} คะแนน (รวมสูงสุด ${maxScore} XP) ตอบผิดหรือหมดเวลาได้ 0 คะแนน`,
      rule3Title: '3. เกณฑ์จัดอันดับกรณีคะแนนเท่ากัน',
      rule3Body:
        'เรียงตามคะแนนรวมสูงสุด แล้วพิจารณาเวลารวมที่ใช้น้อยที่สุดก่อน (รวมข้อที่หมดเวลา)',
      serverTimerNote:
        'การแข่งขันจริงในอนาคตจะตรวจสอบเวลาและเฉลยฝั่งเซิร์ฟเวอร์ทั้งหมด (Client countdown ใช้เพื่อการแสดงผลเท่านั้น)',
    },

    registerPage: {
      backHome: 'กลับหน้าหลัก',
      badge: 'ระบบลงทะเบียนจะเปิดใน Module 05',
      overline: 'JOIN THE EXPERIENCE',
      heading: 'ลงทะเบียนเข้าร่วมกิจกรรมอบรม',
      sampleEventPrefix: 'กิจกรรมตัวอย่าง:',
      noticeTitle: 'ระบบลงทะเบียนจะเปิดใน Module 05',
      noticeBody:
        'ใน Module 01 ยังไม่มีฟอร์มรับข้อมูลส่วนบุคคล การส่งคำขอลงทะเบียน หรือการบันทึกอีเมลลงฐานข้อมูล เพื่อป้องกันการเก็บข้อมูลโดยไม่มีระบบยืนยันตัวตนและนโยบายคุ้มครองข้อมูลส่วนบุคคลที่สมบูรณ์',
      fieldsHeading: 'ข้อมูลที่จะใช้เมื่อเปิดระบบลงทะเบียน (Module 05)',
      plannedFields: [
        'ชื่อ-นามสกุลผู้เข้าร่วม (Full Name)',
        'ประเภทผู้เข้าร่วม (อาจารย์ / เจ้าหน้าที่ / นักศึกษา)',
        'คณะหรือหน่วยงานสังกัดจากรายการข้อมูลหลักของมหาวิทยาลัย',
        'อีเมลมหาวิทยาลัยที่ยืนยันแล้ว (@bu.ac.th หรือ @bumail.net)',
        'รูปแบบการเข้าร่วม (Onsite หรือ Online)',
        'การรับทราบประกาศความเป็นส่วนตัว และตัวเลือกการแสดงชื่อนามแฝงบนกระดานอันดับ',
      ],
      detailsBtn: 'ดูรายละเอียดกิจกรรม',
      homeBtn: 'กลับหน้าหลัก The Arena',
    },

    passPage: {
      backHome: 'กลับหน้าหลัก',
      badge: 'Module 05 • ระบบบัตรเข้างานดิจิทัล',
      overline: 'MY DIGITAL PASS',
      heading: 'ยังไม่มีบัตรเข้างาน — ระบบออกบัตรจะพัฒนาใน Module 05',
      description:
        'บัตรเข้างานดิจิทัลและโทเค็น QR สำหรับ Check-in หน้างานจะออกให้เฉพาะผู้ที่ยืนยันอีเมล BU และลงทะเบียนเข้าร่วมกิจกรรมสำเร็จใน Module 05 เท่านั้น',
      qrNotice:
        'เพื่อความปลอดภัยและป้องกันความสับสน Module 01 จะไม่แสดงภาพ QR Code จำลองที่ดูเหมือนบัตรใช้งานได้จริง',
      registerBtn: 'ดูข้อมูลการลงทะเบียน',
      detailsBtn: 'ดูรายละเอียดกิจกรรม',
    },

    notFoundPage: {
      overline: 'PAGE NOT FOUND',
      heading: 'ไม่พบหน้าที่คุณต้องการ',
      description: (path) => `ไม่พบเส้นทาง ${path} ในต้นแบบ Module 01`,
      homeBtn: 'กลับสู่หน้าหลัก The Arena',
    },

    sessionRecovery: {
      overline: 'SESSION RECOVERY',
      quizHeading: 'ไม่พบรอบการฝึกซ้อมในหน่วยความจำ',
      resultHeading: 'ไม่พบผลคะแนนรอบฝึกซ้อมหลังรีเฟรชหน้าเว็บ',
      description: (sessionId) =>
        `ไม่สามารถกู้คืนเซสชัน "${sessionId}" ได้หลังจากรีเฟรชหน้าเว็บหรือเข้าถึงลิงก์โดยตรง เพื่อป้องกันการสร้างผลคะแนนเทียม ระบบจะไม่จำลองผลลัพธ์แทน`,
      reason:
        'ในรุ่นทดลองใช้งาน (Module 01) ระบบตอบคำถามและจับเวลาจริงจะเปิดใช้งานใน Module 02 และคะแนนโหมดฝึกซ้อมจะถูกเก็บเฉพาะในหน่วยความจำระหว่างเล่นเท่านั้น',
      playBtn: 'ไปยังหน้าเตรียมเข้าเล่น (Play)',
      homeBtn: 'กลับหน้าหลัก The Arena',
    },

    failClosed: {
      overline: 'CONFIGURATION REQUIRED (FAIL-CLOSED)',
      heading: 'ไม่สามารถเปิดระบบในโหมด Production ได้',
      description:
        'ระบบถูกตั้งค่าเป็นโหมด Production แต่โมดูล Backend, Firebase Auth, Firestore และ Cloud Functions (Modules 03–07) ยังไม่พร้อมใช้งานหรือขาดการตั้งค่าที่จำเป็น ระบบจึงปิดการเข้าถึงอย่างปลอดภัยโดยไม่สลับกลับไปแสดงข้อมูลตัวอย่าง',
      missingKeysLabel: 'ตัวแปรสภาพแวดล้อมที่ขาดหายไป:',
      actionHint:
        'สำหรับการเผยแพร่สาธารณะรุ่นทดลองใช้งาน กรุณาตั้งค่า VITE_APP_MODE=demo แล้ว build ใหม่อีกครั้ง',
    },

    states: {
      loadingDefault: 'กำลังโหลดข้อมูลตัวอย่าง...',
      loadingArena: 'กำลังโหลดข้อมูลกิจกรรมและอันดับตัวอย่าง...',
      loadingRanking: 'กำลังโหลดกระดานอันดับตัวอย่าง...',
      errorTitle: 'ไม่สามารถโหลดข้อมูลได้',
      retryBtn: 'ลองใหม่อีกครั้ง',
      missingEventTitle: 'ไม่พบข้อมูลกิจกรรมตัวอย่าง',
      missingEventDesc: 'กรุณาลองโหลดข้อมูลใหม่อีกครั้ง',
      reloadBtn: 'โหลดใหม่',
      genericLoadError: 'เกิดข้อผิดพลาดในการโหลดข้อมูลตัวอย่าง กรุณาลองใหม่อีกครั้ง',
    },

    footer: {
      orgTitle: 'สำนักมาตรฐานคุณภาพการศึกษา • มหาวิทยาลัยกรุงเทพ',
      orgSubtitle: 'Academic Quality Standards Office • Bangkok University',
      statusLine: 'สถานะระบบ: DEMO / ต้นแบบส่วนหน้า Module 01 (ข้อมูลกิจกรรมและอันดับเป็นตัวอย่างสมมติ)',
      privacyTitle: 'ข้อมูลความเป็นส่วนตัว (Module 01)',
      privacyBody:
        'ต้นแบบ Module 01 ไม่มีการเก็บรวบรวมข้อมูลส่วนบุคคล อีเมล ชื่อผู้เข้าร่วม หรือคะแนนการแข่งขันจริง ระบบบันทึกเพียงค่าอวตาร ค่าภาษา และสถานะปิดเสียงไว้ในอุปกรณ์ของคุณเท่านั้น (ประกาศนโยบายความเป็นส่วนตัวฉบับจริงจะเชื่อมต่อใน Module 05)',
    },

    avatars: {
      tiger: {name: 'เสือน้อยคุณภาพ', tagline: 'แม่นยำ รวดเร็ว พร้อมคว้าชัย'},
      fox: {name: 'จิ้งจอกครีเอทีฟ', tagline: 'ไหวพริบไว มองเกมขาด'},
      panda: {name: 'แพนด้าช่างคิด', tagline: 'นิ่ง สุขุม เก็บครบทุกข้อ'},
      astronaut: {name: 'นักบินอวกาศ', tagline: 'ทะยานสู่มาตรฐานระดับสากล'},
      robot: {name: 'หุ่นยนต์ผู้ช่วย', tagline: 'ประมวลผลไว ไม่มีพลาดเป้า'},
    },

    gameCatalog: {
      overline: 'GAME MODULES SHOWCASE',
      heading: 'เลือกชุดเกมและหัวข้อการประลอง (Select Your Quest)',
      subtitle: (gameCount, totalQuestions) =>
        `มีให้เลือก ${gameCount} เกมคุณภาพการศึกษา รวมคลังตัวอย่าง ${totalQuestions} ข้อ • กดเลือกเพื่อดูจำนวนข้อ กติกา และอันดับของแต่ละเกม`,
      activeBadge: 'กำลังเลือกอยู่',
      selectBtn: 'เลือกดูเกมนี้',
      selectedBtn: 'เลือกเกมนี้แล้ว',
      questionsUnit: (count) => `${count} ข้อ`,
      secondsUnit: (sec) => `${sec} วิ/ข้อ`,
      maxXpUnit: (xp) => `สูงสุด ${xp} XP`,
    },

    sampleQuestions: {
      overline: 'SAMPLE QUESTION BANK PREVIEW',
      heading: 'ตัวอย่างคลังข้อคำถามประจำเกม',
      badge: 'อ่านล่วงหน้าเท่านั้น (Module 01) • โหมดตอบคำถามจริงเปิดใน Module 02',
      disclaimer:
        'ชุดคำถามด้านล่างแสดงเพื่อการเตรียมความพร้อมและสำรวจขอบเขตเนื้อหาเท่านั้น ยังไม่มีการจับเวลา ไม่แสดงเฉลยคำตอบ และไม่เปิดส่งคำตอบใน Module 01',
      topicLabel: 'หมวดเนื้อหา',
      questionPrefix: (order) => `ข้อที่ ${order}`,
      showAllBtn: (count) => `แสดงครบทั้งหมด ${count} ข้อ`,
      showLessBtn: (shown) => `ย่อเหลือ ${shown} ข้อแรก`,
      emptyMessage: 'ยังไม่มีตัวอย่างข้อคำถามสำหรับเกมนี้',
    },

    demoEventLocale: {
      title: 'AUN-QA Training — ตัวอย่างกิจกรรม',
      description: 'กิจกรรมส่งเสริมความรู้และการมีส่วนร่วมด้านการประกันคุณภาพการศึกษา',
    },

    demoEventsLocale: {
      'demo-aunqa-001': {
        title: 'AUN-QA Training — ตัวอย่างกิจกรรม',
        description: 'กิจกรรมส่งเสริมความรู้และการมีส่วนร่วมด้านการประกันคุณภาพการศึกษา AUN-QA Version 4.0',
      },
      'demo-pdca-002': {
        title: 'PDCA Quality Sprint — เกมวงจรพัฒนาคุณภาพ',
        description: 'เกมท้าทายความเร็วด้านวงจร Plan-Do-Check-Act และการปรับปรุงกระบวนการทำงานอย่างต่อเนื่อง',
      },
      'demo-edpex-003': {
        title: 'EdPEx Excellence Arena — เกมเกณฑ์คุณภาพการศึกษา',
        description: 'ประลองความรู้เกณฑ์ EdPEx 7 หมวด เพื่อยกระดับองค์กรสู่ความเป็นเลิศทางการศึกษา',
      },
      'demo-obe-004': {
        title: 'OBE & Curriculum Quest — เกมออกแบบผลลัพธ์การเรียนรู้',
        description: 'เกมเจาะลึก Outcome-Based Education (PLO/CLO), Constructive Alignment และการประเมินผลลัพธ์ผู้เรียน',
      },
    },

    demoUnits: {
      'คณะบริหารธุรกิจ (ตัวอย่าง)': 'คณะบริหารธุรกิจ (ตัวอย่าง)',
      'คณะนิเทศศาสตร์ (ตัวอย่าง)': 'คณะนิเทศศาสตร์ (ตัวอย่าง)',
      'คณะวิศวกรรมศาสตร์ (ตัวอย่าง)': 'คณะวิศวกรรมศาสตร์ (ตัวอย่าง)',
      'คณะเทคโนโลยีสารสนเทศและนวัตกรรม (ตัวอย่าง)': 'คณะเทคโนโลยีสารสนเทศและนวัตกรรม (ตัวอย่าง)',
      'คณะบัญชี (ตัวอย่าง)': 'คณะบัญชี (ตัวอย่าง)',
      'คณะมนุษยศาสตร์และการจัดการการท่องเที่ยว (ตัวอย่าง)': 'คณะมนุษยศาสตร์และการจัดการการท่องเที่ยว (ตัวอย่าง)',
    },
  },

  en: {
    skipToContent: 'Skip to main content',
    demoBadge: 'DEMO / System Preview',
    demoShortBadge: 'DEMO',
    demoNoticeBanner:
      'Demo & Practice Mode — Scores are not eligible for official prizes and real registration is not open yet (โหมดทดลองใช้งาน — คะแนนไม่ใช้แข่งขันชิงรางวัลและยังไม่รับลงทะเบียนจริง)',
    offlineBanner: 'You are currently offline — showing sample data loaded in this session.',
    languageSelectorLabel: 'Select language',

    nav: {
      mainAriaLabel: 'Primary navigation',
      menuAriaLabel: 'Main menu',
      mobileAriaLabel: 'Mobile bottom navigation',
      home: 'Home',
      play: 'Play',
      ranking: 'Ranking',
      pass: 'My Pass',
      avatarLabel: 'Your Avatar',
      avatarUnselected: 'Not selected',
      change: 'Change',
      chooseAvatar: 'Pick Avatar',
      registerTitle: 'JOIN THE EXPERIENCE',
      registerDesc: 'Preview AUN-QA training registration flow (launches in Module 05).',
      registerCta: 'Register Event',
    },

    sound: {
      mutedLabel: 'Game Sound: Muted (Default)',
      unmutedLabel: 'Game Sound: Pre-enabled',
      mutedShort: 'Muted',
      unmutedShort: 'Sound On',
      ariaMuted: 'Future game sound preference: currently muted (click to enable for Module 02)',
      ariaUnmuted: 'Future game sound preference: currently enabled (click to mute)',
      tooltip: 'Saves sound preference for Module 02 gameplay (no audio playback in Module 01)',
    },

    hero: {
      overline: 'THE AUN-QA CHALLENGE',
      supportingCopy: 'Test your knowledge, climb the board, and claim a TOP 3 spot!',
      subCopy:
        'Bangkok University’s interactive AUN-QA quality assurance arena. Choose your avatar, review the speed-challenge rules, and get ready for launch.',
      primaryCta: 'START YOUR QUEST',
      secondaryCta: 'JOIN THE EXPERIENCE',
      trophyAlt: '3D-inspired metallic trophy illustration for BU Quality Quest',
    },

    missionStats: {
      heading: 'Mission Rules',
      subtitle: 'Derived directly from the sample event quiz configuration',
      questionsTitle: 'Questions per Round',
      questionsDetail: (choices) => `${choices} choices per question`,
      timeTitle: 'Time Limit',
      timeDetail: 'Faster answers earn speed bonus XP',
      maxXpTitle: 'Maximum Possible Score',
      maxXpDetail: (base, bonus) => `Base ${base} + up to ${bonus} bonus/question`,
    },

    questCard: {
      overline: 'YOUR NEXT QUEST',
      statusPending: 'Competition not open yet',
      title: 'AUN-QA Speed Challenge',
      summary: (count) => `${count} Questions • Fast Answers • Speed Bonus`,
      noticeTitle: 'Prototype Status (Module 01)',
      noticeBody: (maxXp, seconds) =>
        `Practice mode launches in Module 02. Official competition for up to ${maxXp} XP (${seconds}s per question) opens once BU email verification is connected.`,
      cta: 'Explore Play Modes',
    },

    avatarSection: {
      heading: 'Choose Your Avatar',
      subtitle:
        'Pick from 5 local character avatars right away without signing up. Saved locally on your device.',
      manageLink: 'Manage Avatar',
      selectedBadge: 'Selected',
      currentLabel: (nameTh, nameEn) => `Current Avatar: ${nameEn} (${nameTh})`,
      unselectedLabel: 'No avatar selected yet — choose one above with no sign-up required.',
      savedFeedback: (name) => `Selected "${name}" and saved to this device.`,
      resetFeedback: 'Avatar preference reset to default.',
      storedHint: 'Your selection is saved locally for the Arena header and play entry screens.',
      unavailableHint: 'Browser storage is restricted; selection is kept for this session only.',
      resetBtn: 'Reset',
      radiogroupLabel: 'Choose your gaming character avatar',
    },

    avatarPage: {
      backHome: 'Back to Home',
      badge: 'Saved locally on this device • No sign-up required',
      overline: 'CHOOSE YOUR AVATAR',
      heading: 'Select Your Arena Avatar',
      description:
        'Your chosen avatar appears in the navigation bar and play entry screens. You can change or reset it anytime without collecting personal data.',
      previewLabel: 'Live Preview',
      unselected: 'Not selected',
      nextPlayCta: 'Continue to Play Entry',
    },

    podium: {
      title: 'Hall of Fame',
      subtitle: 'Sample Top 3 podium layout preview',
      demoLabel: 'DEMO RANKING — Illustrative scores, not real results',
      emptyTitle: 'No sample rankings yet',
      emptyDesc: 'Top 3 participants will appear on this podium once event scores are recorded.',
      rankLabels: {
        1: 'RANK 1 • GOLD',
        2: 'RANK 2 • SILVER',
        3: 'RANK 3 • BRONZE',
      },
      xpLabel: 'XP (Sample)',
      elapsedTime: (seconds) => `Total time ${seconds}s`,
      viewAll: 'View Full Ranking',
      avatarAlt: (name) => `${name}'s avatar`,
    },

    rankingList: {
      emptyTitle: 'No ranking entries available',
      emptyDesc: 'Sorted leaderboard entries will appear here when demo or verified scores exist.',
      heading: 'Sample Leaderboard',
      totalCount: (count) => `${count} entries`,
      rankAria: (rank) => `Rank ${rank}`,
    },

    rankingPage: {
      backHome: 'Back to Home',
      badge: 'Sample Data (Module 01) • Live board launches in Module 04',
      rulesHeading: 'Ranking Policy & Winner Verification',
      sortTitle: 'Deterministic Tie-Break Order',
      sortBody:
        '1) Highest totalScore DESC → 2) Lowest totalElapsedMs ASC → 3) Earliest finishedAt ASC → 4) entryId ASC',
      provisionalTitle: 'Provisional Rank vs. Official Winners',
      provisionalBody:
        'In Module 04, live standings during an active event are labeled Provisional. Final Top 3 winners require valid registration and organizer verification.',
    },

    eventCard: {
      overline: 'EVENT SHOWCASE',
      badge: 'Registration not open yet • Sample Event',
      pendingText: 'To be announced',
      plannedModes: (modes) => `${modes} (Planned formats)`,
      speakerLabel: 'Speaker',
      dateLabel: 'Date & Time',
      venueLabel: 'Venue',
      modeLabel: 'Attendance Mode',
      detailsBtn: 'Event Details',
      registerBtn: 'Registration Info (Module 05)',
      bannerAlt: 'AUN-QA Training event decorative illustration',
    },

    eventPage: {
      backHome: 'Back to The Arena',
      eventIdBadge: (id) => `Sample Event ID: ${id}`,
      loading: 'Loading event details...',
      notFoundTitle: 'Event Not Found',
      notFoundDesc: (id) => `No demo event found for ID "${id}" in Module 01.`,
      notFoundBtn: 'Back to Home',
      draftBadge: 'Draft Event Preview',
      regClosedBadge: 'Registration Not Open',
      playBtn: 'Explore Play Modes',
      registerBtn: 'View Registration Plan',
      regWindowLabel: 'Registration Window',
      compWindowLabel: 'Competition Window',
      rulesHeading: 'Event Quiz Rules & Scoring Breakdown',
      questionCountLabel: 'Questions',
      questionCountVal: (count) => `${count} Questions`,
      timePerQuestionLabel: 'Time per Question',
      timePerQuestionVal: (sec) => `${sec} seconds`,
      scorePerQuestionLabel: 'Points per Question',
      scorePerQuestionVal: (base, bonus) => `${base} + up to ${bonus}`,
      maxScoreLabel: 'Max Total Score',
    },

    playPage: {
      backHome: 'Back to Home',
      badge: 'Module 01 • Quiz timer and question bank not yet active',
      overline: 'PLAY ARENA ENTRY',
      heading: 'Choose Your AUN-QA Challenge Mode',
      description:
        'Preview the structure for Practice and Official Challenge modes defined in the Blueprint. Interactive gameplay and timers launch starting in Module 02.',
      avatarReadyLabel: 'Ready Avatar',
      avatarUnselected: 'No avatar selected',
      changeAvatar: 'Change Avatar',
      practiceOverline: 'MODE 01 • PRACTICE',
      practiceBadge: 'Opens in Module 02',
      practiceTitle: 'Practice Mode',
      practiceDesc:
        'Play unlimited rounds without signing in. Ideal for reviewing AUN-QA concepts before competing.',
      practiceBullets: [
        'Uses a separate public practice bank with post-game answer explanations',
        'No email or personal registration required',
        'Practice scores never appear on the official leaderboard',
      ],
      practiceBtn: 'Not active in Module 01 (Available in Module 02)',
      officialOverline: 'MODE 02 • OFFICIAL CHALLENGE',
      officialBadge: 'Opens in Modules 03–05',
      officialTitle: 'Official Challenge',
      officialDesc:
        'For Bangkok University faculty, staff, and students competing for Top 3 recognition.',
      officialBullets: [
        'Limited to 1 attempt per verified university email (@bu.ac.th / @bumail.net)',
        'Server-authoritative timer and scoring for fair play',
        'Requires valid event registration within the deadline to qualify for prizes',
      ],
      officialBtn: 'Requires BU auth integration in Modules 03–05',
      rulesHeading: 'Speed Challenge Scoring Rules',
      rule1Title: '1. Round Structure',
      rule1Body: (count, choices, sec) =>
        `${count} questions • ${choices} choices each • ${sec}s time limit per question`,
      rule2Title: '2. Base Points & Speed Bonus',
      rule2Body: (base, bonus, maxScore) =>
        `Correct answers award ${base} base points + up to ${bonus} speed bonus (max ${maxScore} XP). Wrong or timed-out answers score 0.`,
      rule3Title: '3. Tie-Break Ranking Rule',
      rule3Body:
        'Sorted by highest total score first, then lowest cumulative elapsed time (including timeouts).',
      serverTimerNote:
        'In official competitions, all timers and answer validation run on the server (client countdowns are visual only).',
    },

    registerPage: {
      backHome: 'Back to Home',
      badge: 'Registration opens in Module 05',
      overline: 'JOIN THE EXPERIENCE',
      heading: 'Event Training Registration',
      sampleEventPrefix: 'Sample Event:',
      noticeTitle: 'Registration launches in Module 05',
      noticeBody:
        'Module 01 intentionally omits personal data forms, mock submissions, and email collection until verified BU authentication and full privacy consent flows are ready.',
      fieldsHeading: 'Planned Registration Fields (Module 05)',
      plannedFields: [
        'Participant Full Name',
        'Participant Type (Faculty / Staff / Student)',
        'Faculty or Unit from approved university master list',
        'Verified University Email (@bu.ac.th or @bumail.net)',
        'Attendance Mode (Onsite or Online)',
        'Privacy notice acknowledgement & public leaderboard alias preference',
      ],
      detailsBtn: 'View Event Details',
      homeBtn: 'Back to The Arena',
    },

    passPage: {
      backHome: 'Back to Home',
      badge: 'Module 05 • Digital Pass System',
      overline: 'MY DIGITAL PASS',
      heading: 'No Digital Pass yet — Ticket issuance launches in Module 05',
      description:
        'Digital event passes and opaque check-in QR tokens will only be issued to participants who verify their BU email and complete registration in Module 05.',
      qrNotice:
        'To prevent confusion, Module 01 never displays a placeholder QR code that looks like an active pass.',
      registerBtn: 'View Registration Info',
      detailsBtn: 'View Event Details',
    },

    notFoundPage: {
      overline: 'PAGE NOT FOUND',
      heading: 'Page Not Found',
      description: (path) => `The route ${path} does not exist in this Module 01 prototype.`,
      homeBtn: 'Return to The Arena',
    },

    sessionRecovery: {
      overline: 'SESSION RECOVERY',
      quizHeading: 'Practice Session Unavailable',
      resultHeading: 'Practice Result Cannot Be Restored After Refresh',
      description: (sessionId) =>
        `Session "${sessionId}" is not available in memory after a browser refresh or direct link visit. No fabricated score or result will be displayed.`,
      reason:
        'In this Module 01 release, live interactive quizzes launch in Module 02, and in-memory practice sessions reset on page reload.',
      playBtn: 'Go to Play Entry',
      homeBtn: 'Return to The Arena',
    },

    failClosed: {
      overline: 'CONFIGURATION REQUIRED (FAIL-CLOSED)',
      heading: 'Production Mode Cannot Start',
      description:
        'The application was configured with VITE_APP_MODE=production, but Modules 03–07 Firebase backend services or required environment variables are missing. To fail safely, demo data is never substituted in production mode.',
      missingKeysLabel: 'Missing environment variables:',
      actionHint: 'Set VITE_APP_MODE=demo and rebuild for public demo deployment.',
    },

    states: {
      loadingDefault: 'Loading sample data...',
      loadingArena: 'Loading sample event and leaderboard...',
      loadingRanking: 'Loading sample leaderboard...',
      errorTitle: 'Unable to Load Data',
      retryBtn: 'Try Again',
      missingEventTitle: 'Sample Event Unavailable',
      missingEventDesc: 'Please try reloading the sample data.',
      reloadBtn: 'Reload',
      genericLoadError: 'Failed to load sample data. Please try again.',
    },

    footer: {
      orgTitle: 'Academic Quality Standards Office • Bangkok University',
      orgSubtitle: 'สำนักมาตรฐานคุณภาพการศึกษา • มหาวิทยาลัยกรุงเทพ',
      statusLine: 'Status: DEMO / Module 01 Frontend Prototype (Illustrative data only)',
      privacyTitle: 'Privacy Information (Module 01)',
      privacyBody:
        'Module 01 collects no personal registration data, emails, real names, or official scores. Only your avatar, language, and mute preferences are stored locally on this device (full privacy notice integrates in Module 05).',
    },

    avatars: {
      tiger: {name: 'Quality Tiger', tagline: 'Sharp, fast, ready to win'},
      fox: {name: 'Creative Fox', tagline: 'Quick wit and tactical edge'},
      panda: {name: 'Smart Panda', tagline: 'Calm, steady, accurate'},
      astronaut: {name: 'Quest Astronaut', tagline: 'Aiming for global standards'},
      robot: {name: 'QA Bot', tagline: 'Precision processing, zero misses'},
    },

    gameCatalog: {
      overline: 'GAME MODULES SHOWCASE',
      heading: 'Select Your Quality Quest',
      subtitle: (gameCount, totalQuestions) =>
        `Choose from ${gameCount} educational quality games totaling ${totalQuestions} sample questions. Click a game to inspect its rules, question preview, and rankings.`,
      activeBadge: 'Selected',
      selectBtn: 'Select Game',
      selectedBtn: 'Active Game',
      questionsUnit: (count) => `${count} Qs`,
      secondsUnit: (sec) => `${sec}s/Q`,
      maxXpUnit: (xp) => `Max ${xp} XP`,
    },

    sampleQuestions: {
      overline: 'SAMPLE QUESTION BANK PREVIEW',
      heading: 'Sample Questions Preview',
      badge: 'Read-Only Preview (Module 01) • Live play opens in Module 02',
      disclaimer:
        'Questions below are shown for study preview only. Answer keys, interactive scoring, and live timers are intentionally omitted in Module 01.',
      topicLabel: 'Topic',
      questionPrefix: (order) => `Q${order}`,
      showAllBtn: (count) => `Show all ${count} questions`,
      showLessBtn: (shown) => `Show first ${shown} questions`,
      emptyMessage: 'No sample questions available for this game yet.',
    },

    demoEventLocale: {
      title: 'AUN-QA Training — Sample Event',
      description: 'An interactive training and challenge promoting AUN-QA educational quality standards.',
    },

    demoEventsLocale: {
      'demo-aunqa-001': {
        title: 'AUN-QA Training — Sample Event',
        description: 'An interactive training and challenge promoting AUN-QA Version 4.0 educational quality standards.',
      },
      'demo-pdca-002': {
        title: 'PDCA Quality Sprint — Continuous Improvement Game',
        description: 'Fast-paced challenge on the Plan-Do-Check-Act cycle, root cause analysis, and continuous quality improvement.',
      },
      'demo-edpex-003': {
        title: 'EdPEx Excellence Arena — 7 Categories Challenge',
        description: 'Explore Education Criteria for Performance Excellence (EdPEx) across leadership, strategy, and results.',
      },
      'demo-obe-004': {
        title: 'OBE & Curriculum Quest — Learning Outcomes Marathon',
        description: 'Deep-dive into Outcome-Based Education (PLO/CLO), Constructive Alignment, and student assessment.',
      },
    },

    demoUnits: {
      'คณะบริหารธุรกิจ (ตัวอย่าง)': 'School of Business Administration (Sample)',
      'คณะนิเทศศาสตร์ (ตัวอย่าง)': 'School of Communication Arts (Sample)',
      'คณะวิศวกรรมศาสตร์ (ตัวอย่าง)': 'School of Engineering (Sample)',
      'คณะเทคโนโลยีสารสนเทศและนวัตกรรม (ตัวอย่าง)': 'School of Information Technology and Innovation (Sample)',
      'คณะบัญชี (ตัวอย่าง)': 'School of Accounting (Sample)',
      'คณะมนุษยศาสตร์และการจัดการการท่องเที่ยว (ตัวอย่าง)': 'School of Humanities and Tourism Management (Sample)',
    },
  },

  zh: {
    skipToContent: '跳至主要内容',
    demoBadge: 'DEMO / 系统演示',
    demoShortBadge: 'DEMO',
    demoNoticeBanner: '演示与练习模式 — 分数不用于正式评奖，暂未开放正式报名（โหมดทดลองใช้งาน）',
    offlineBanner: '当前处于离线状态 — 正在显示本次会话已加载的示例数据',
    languageSelectorLabel: '选择语言',

    nav: {
      mainAriaLabel: '主导航栏',
      menuAriaLabel: '主菜单',
      mobileAriaLabel: '移动端底部导航',
      home: '首页',
      play: '开始挑战',
      ranking: '排行榜',
      pass: '入场券',
      avatarLabel: '当前头像',
      avatarUnselected: '尚未选择',
      change: '更换',
      chooseAvatar: '选择头像',
      registerTitle: 'JOIN THE EXPERIENCE',
      registerDesc: '预览 AUN-QA 培训报名流程（将于 Module 05 正式开放）',
      registerCta: '活动报名',
    },

    sound: {
      mutedLabel: '游戏音效：静音（默认）',
      unmutedLabel: '游戏音效：已预先开启',
      mutedShort: '静音',
      unmutedShort: '音效开',
      ariaMuted: '未来游戏音效偏好：当前为静音（点击为 Module 02 开启音效）',
      ariaUnmuted: '未来游戏音效偏好：当前已开启（点击静音）',
      tooltip: '保存游戏音效偏好以供 Module 02 使用（Module 01 暂不播放音频）',
    },

    hero: {
      overline: 'THE AUN-QA CHALLENGE',
      supportingCopy: '挑战你的质量知识实力，赢取积分，争夺 TOP 3 大奖！',
      subCopy:
        '曼谷大学 AUN-QA 教育质量保障趣味知识竞技场。选择专属头像，了解竞速规则，准备迎接正式挑战。',
      primaryCta: 'START YOUR QUEST — 开始挑战',
      secondaryCta: 'JOIN THE EXPERIENCE — 活动报名',
      trophyAlt: 'BU Quality Quest 3D 风格金属奖杯插画',
    },

    missionStats: {
      heading: '赛场规则 (Mission Rules)',
      subtitle: '根据示例活动的测验配置自动计算',
      questionsTitle: '每轮题数',
      questionsDetail: (choices) => `每题 ${choices} 个选项`,
      timeTitle: '每题限时',
      timeDetail: '答题越快，速度加分越高',
      maxXpTitle: '最高可得总分',
      maxXpDetail: (base, bonus) => `基础 ${base} 分 + 最高速度加分 ${bonus}/题`,
    },

    questCard: {
      overline: 'YOUR NEXT QUEST',
      statusPending: '正式比赛尚未开放',
      title: 'AUN-QA Speed Challenge',
      summary: (count) => `${count} 题 • 快速作答 • 速度加分`,
      noticeTitle: '演示系统状态 (Module 01)',
      noticeBody: (maxXp, seconds) =>
        `练习模式（Practice）将在 Module 02 开放；最高 ${maxXp} XP（每题 ${seconds} 秒）的正式比赛将在接入曼谷大学邮箱验证后开放。`,
      cta: '查看参赛模式详情',
    },

    avatarSection: {
      heading: '选择你的专属头像 (Choose Your Avatar)',
      subtitle: '无需注册即可从 5 款本地角色头像中任选一款，偏好设置将保存在当前设备中',
      manageLink: '管理头像',
      selectedBadge: '已选择',
      currentLabel: (_nameTh, nameEn) => `当前头像：${nameEn}`,
      unselectedLabel: '尚未选择头像 — 无需注册，点击上方角色即可立即选择',
      savedFeedback: (name) => `已选择“${name}”并保存在本设备中`,
      resetFeedback: '头像设置已重置为默认状态',
      storedHint: '所选头像将本地保存，用于首页与备赛页面展示',
      unavailableHint: '浏览器限制持久化存储，当前选择仅在本次会话中有效',
      resetBtn: '重置选择',
      radiogroupLabel: '选择游戏角色头像',
    },

    avatarPage: {
      backHome: '返回首页',
      badge: '仅保存在本设备 • 无需注册',
      overline: 'CHOOSE YOUR AVATAR',
      heading: '选择你的赛场头像',
      description:
        '你选择的头像将显示在导航栏与参赛准备界面中，可随时更改或清除，绝不收集任何个人隐私信息。',
      previewLabel: '效果预览',
      unselected: '尚未选择',
      nextPlayCta: '前往参赛准备页 (Play)',
    },

    podium: {
      title: 'Hall of Fame',
      subtitle: '前三名领奖台展示示例',
      demoLabel: 'DEMO RANKING — 模拟示例分数，非真实比赛结果',
      emptyTitle: '暂无示例排名数据',
      emptyDesc: '活动产生参赛成绩后，前三名选手将在此领奖台展示',
      rankLabels: {
        1: '第 1 名 • GOLD',
        2: '第 2 名 • SILVER',
        3: '第 3 名 • BRONZE',
      },
      xpLabel: 'XP（示例数据）',
      elapsedTime: (seconds) => `总用时 ${seconds}s`,
      viewAll: '查看全部排名',
      avatarAlt: (name) => `${name} 的头像`,
    },

    rankingList: {
      emptyTitle: '暂无排名数据',
      emptyDesc: '当存在示例数据或经审核的比赛成绩时，排行榜将显示于此',
      heading: '排名列表（模拟数据）',
      totalCount: (count) => `共 ${count} 条记录`,
      rankAria: (rank) => `第 ${rank} 名`,
    },

    rankingPage: {
      backHome: '返回首页',
      badge: '模拟数据 (Module 01) • 实时榜单将于 Module 04 开放',
      rulesHeading: '排名规则与获奖认定说明',
      sortTitle: '确定性排序规则 (Deterministic Sort)',
      sortBody:
        '1) 总分最高优先 (totalScore DESC) → 2) 总用时最短优先 (totalElapsedMs ASC) → 3) 完赛时间最早优先 (finishedAt ASC) → 4) 记录编号 (entryId ASC)',
      provisionalTitle: '临时排名 vs 官方最终获奖名单',
      provisionalBody:
        '在 Module 04 正式上线后，比赛期间的榜单将标注为“临时排名（Provisional）”，最终前三名获奖者须核验有效报名资格并经主办方确认后公布。',
    },

    eventCard: {
      overline: 'EVENT SHOWCASE',
      badge: '尚未开放正式报名 • 示例活动',
      pendingText: '待公布详情',
      plannedModes: (modes) => `${modes}（计划形式）`,
      speakerLabel: '主讲嘉宾',
      dateLabel: '活动时间',
      venueLabel: '活动地点',
      modeLabel: '参与方式',
      detailsBtn: '查看活动详情',
      registerBtn: '查看报名流程 (Module 05)',
      bannerAlt: 'AUN-QA 培训活动插画',
    },

    eventPage: {
      backHome: '返回 The Arena 首页',
      eventIdBadge: (id) => `示例活动编号：${id}`,
      loading: '正在加载活动详情...',
      notFoundTitle: '未找到指定活动',
      notFoundDesc: (id) => `在 Module 01 示例数据中未找到编号为“${id}”的活动`,
      notFoundBtn: '返回首页',
      draftBadge: '活动预览 (Draft Preview)',
      regClosedBadge: '暂未开放报名',
      playBtn: '查看参赛模式',
      registerBtn: '查看报名流程',
      regWindowLabel: '报名开放时段',
      compWindowLabel: '正式比赛时段',
      rulesHeading: '活动测验规则与积分结构',
      questionCountLabel: '题目数量',
      questionCountVal: (count) => `${count} 题`,
      timePerQuestionLabel: '每题限时',
      timePerQuestionVal: (sec) => `${sec} 秒`,
      scorePerQuestionLabel: '单题分值',
      scorePerQuestionVal: (base, bonus) => `${base} + 最高 ${bonus}`,
      maxScoreLabel: '最高满分',
    },

    playPage: {
      backHome: '返回首页',
      badge: 'Module 01 • 计时答题与题库系统尚未开放',
      overline: 'PLAY ARENA ENTRY',
      heading: '选择 AUN-QA 知识挑战模式',
      description:
        '本页面展示蓝图规划中的练习模式与正式比赛结构，交互式答题与计时功能将从 Module 02 起陆续开放。',
      avatarReadyLabel: '已就绪头像',
      avatarUnselected: '尚未选择头像',
      changeAvatar: '更换头像',
      practiceOverline: 'MODE 01 • PRACTICE',
      practiceBadge: '将于 Module 02 开放',
      practiceTitle: '练习模式 (Practice Mode)',
      practiceDesc: '无需验证身份即可无限次试玩，适合在正式参赛前复习 AUN-QA 核心概念。',
      practiceBullets: [
        '使用独立的公开练习题库，答题结束后提供答案解析',
        '无需填写邮箱或任何个人信息',
        '练习模式成绩不会计入官方排行榜',
      ],
      practiceBtn: 'Module 01 暂未开放（将在 Module 02 上线）',
      officialOverline: 'MODE 02 • OFFICIAL CHALLENGE',
      officialBadge: '将于 Modules 03–05 开放',
      officialTitle: '正式竞速赛 (Official Challenge)',
      officialDesc: '面向曼谷大学教师、教职员及学生开放，争夺前 3 名大奖。',
      officialBullets: [
        '每个已验证的学校邮箱（@bu.ac.th / @bumail.net）限参赛 1 次',
        '由服务器端统一计时与计分，确保公平公正',
        '须在规定时间内完成活动报名方具备获奖资格',
      ],
      officialBtn: '需在 Modules 03–05 接入身份验证后开放',
      rulesHeading: 'Speed Challenge 计分规则',
      rule1Title: '1. 题目结构',
      rule1Body: (count, choices, sec) => `共 ${count} 题 • 每题 ${choices} 个选项 • 每题限时 ${sec} 秒`,
      rule2Title: '2. 基础分与速度加分',
      rule2Body: (base, bonus, maxScore) =>
        `答对获得基础 ${base} 分 + 最高 ${bonus} 分速度奖励（满分 ${maxScore} XP）；答错或超时计 0 分。`,
      rule3Title: '3. 同分排序规则',
      rule3Body: '优先比较总得分高低；若总分相同，则累计用时越短者排名越前（含超时题目）。',
      serverTimerNote:
        '未来正式比赛中所有计时与判分均由服务器权威执行（客户端倒计时仅作界面展示）。',
    },

    registerPage: {
      backHome: '返回首页',
      badge: '报名系统将于 Module 05 开放',
      overline: 'JOIN THE EXPERIENCE',
      heading: '培训活动报名入口',
      sampleEventPrefix: '示例活动：',
      noticeTitle: '报名系统将于 Module 05 正式开放',
      noticeBody:
        '为确保隐私合规与身份验证安全，Module 01 不提供个人资料输入表单、模拟提交或数据库写入功能。',
      fieldsHeading: 'Module 05 正式报名将收集的字段说明',
      plannedFields: [
        '参与者姓名 (Full Name)',
        '身份类型（教师 / 职员 / 学生）',
        '所属学院或部门（来自学校标准单位列表）',
        '已验证的曼谷大学邮箱（@bu.ac.th 或 @bumail.net）',
        '参与形式（线下 Onsite 或线上 Online）',
        '隐私声明确认及排行榜昵称/实名公开偏好设置',
      ],
      detailsBtn: '查看活动详情',
      homeBtn: '返回 The Arena 首页',
    },

    passPage: {
      backHome: '返回首页',
      badge: 'Module 05 • 电子入场券系统',
      overline: 'MY DIGITAL PASS',
      heading: '暂无电子入场券 — 制券系统将于 Module 05 开发',
      description:
        '电子入场券及用于现场签到的匿名 QR 通行码仅在 Module 05 完成学校邮箱验证与活动报名后签发。',
      qrNotice: '为避免误导，Module 01 不会展示看似有效的模拟二维码。',
      registerBtn: '查看报名流程说明',
      detailsBtn: '查看活动详情',
    },

    notFoundPage: {
      overline: 'PAGE NOT FOUND',
      heading: '未找到您访问的页面',
      description: (path) => `Module 01 原型中不存在路径 ${path}`,
      homeBtn: '返回 The Arena 首页',
    },

    sessionRecovery: {
      overline: 'SESSION RECOVERY',
      quizHeading: '内存中未找到该练习会话',
      resultHeading: '刷新后无法恢复练习成绩',
      description: (sessionId) =>
        `刷新页面或直接访问链接后，无法从内存中恢复会话“${sessionId}”。系统不会伪造任何虚构分数或成绩结果。`,
      reason:
        '当前为 Module 01 演示版本，实时答题功能将于 Module 02 上线，且练习成绩仅在当次会话内存中保留。',
      playBtn: '前往参赛准备页',
      homeBtn: '返回 The Arena 首页',
    },

    failClosed: {
      overline: 'CONFIGURATION REQUIRED (FAIL-CLOSED)',
      heading: '无法在 Production 模式下启动',
      description:
        '当前构建配置了 VITE_APP_MODE=production，但 Modules 03–07 的 Firebase 后端服务或必需环境变量尚未就绪。为确保安全，系统已按失效关闭原则停止运行，绝不会静默降级为演示数据。',
      missingKeysLabel: '缺失的环境变量：',
      actionHint: '如需部署公开演示版，请将 VITE_APP_MODE 设为 demo 后重新构建。',
    },

    states: {
      loadingDefault: '正在加载示例数据...',
      loadingArena: '正在加载示例活动与排行榜...',
      loadingRanking: '正在加载示例排行榜...',
      errorTitle: '无法加载数据',
      retryBtn: '重试',
      missingEventTitle: '未找到示例活动数据',
      missingEventDesc: '请点击重新加载示例数据',
      reloadBtn: '重新加载',
      genericLoadError: '加载示例数据时发生错误，请稍后重试',
    },

    footer: {
      orgTitle: '曼谷大学教育质量标准办公室 • Bangkok University',
      orgSubtitle: 'Academic Quality Standards Office • สำนักมาตรฐานคุณภาพการศึกษา',
      statusLine: '系统状态：DEMO / Module 01 前端原型（活动与排名均为模拟示例数据）',
      privacyTitle: '隐私保护说明 (Module 01)',
      privacyBody:
        'Module 01 不会收集或上传任何个人报名信息、电子邮箱、真实姓名或正式比赛成绩。本系统仅在您的设备本地保存头像、语言及静音偏好（完整隐私政策将于 Module 05 接入）。',
    },

    avatars: {
      tiger: {name: '品质小虎', tagline: '精准敏捷，蓄势夺冠'},
      fox: {name: '创意灵狐', tagline: '思维敏锐，洞察全局'},
      panda: {name: '智慧熊猫', tagline: '沉着冷静，稳扎稳打'},
      astronaut: {name: '探索宇航员', tagline: '冲向国际质量标准'},
      robot: {name: 'QA 智能助手', tagline: '高效演算，零失误'},
    },

    gameCatalog: {
      overline: 'GAME MODULES SHOWCASE',
      heading: '选择质量挑战游戏主题',
      subtitle: (gameCount, totalQuestions) =>
        `共提供 ${gameCount} 款质量标准主题游戏、累计 ${totalQuestions} 道示例题目 • 点击切换查看各游戏的规则、题库预览与排行榜`,
      activeBadge: '当前已选',
      selectBtn: '选择此游戏',
      selectedBtn: '已选中',
      questionsUnit: (count) => `${count} 题`,
      secondsUnit: (sec) => `${sec} 秒/题`,
      maxXpUnit: (xp) => `满分 ${xp} XP`,
    },

    sampleQuestions: {
      overline: 'SAMPLE QUESTION BANK PREVIEW',
      heading: '游戏示例题库预览',
      badge: '仅限预览 (Module 01) • 交互式作答将在 Module 02 开放',
      disclaimer:
        '以下题目仅作范围预览与学习准备使用，Module 01 暂不提供计时器、答案解析及提交评分功能。',
      topicLabel: '所属主题',
      questionPrefix: (order) => `第 ${order} 题`,
      showAllBtn: (count) => `展开全部 ${count} 道题目`,
      showLessBtn: (shown) => `收起至前 ${shown} 题`,
      emptyMessage: '该游戏暂未提供示例题目',
    },

    demoEventLocale: {
      title: 'AUN-QA 培训 — 示例活动',
      description: '旨在推广教育质量保障知识并促进曼谷大学师生参与的互动活动',
    },

    demoEventsLocale: {
      'demo-aunqa-001': {
        title: 'AUN-QA 培训 — 示例活动',
        description: '旨在推广 AUN-QA 4.0 教育质量保障知识并促进曼谷大学师生参与的互动活动',
      },
      'demo-pdca-002': {
        title: 'PDCA Quality Sprint — 质量持续改进挑战',
        description: '聚焦 Plan-Do-Check-Act 戴明环与质量持续改进流程的竞速知识挑战赛',
      },
      'demo-edpex-003': {
        title: 'EdPEx Excellence Arena — 卓越绩效七大准则挑战',
        description: '围绕 EdPEx 教育卓越绩效七大类准则开展深入测验，助力高校质量治理升级',
      },
      'demo-obe-004': {
        title: 'OBE & Curriculum Quest — 成果导向课程马拉松',
        description: '深入考察成果导向教育 (OBE)、PLO/CLO 课程对标及学习成效评估体系',
      },
    },

    demoUnits: {
      'คณะบริหารธุรกิจ (ตัวอย่าง)': '工商管理学院（示例）',
      'คณะนิเทศศาสตร์ (ตัวอย่าง)': '传播艺术学院（示例）',
      'คณะวิศวกรรมศาสตร์ (ตัวอย่าง)': '工程学院（示例）',
      'คณะเทคโนโลยีสารสนเทศและนวัตกรรม (ตัวอย่าง)': '信息技术与创新学院（示例）',
      'คณะบัญชี (ตัวอย่าง)': '会计学院（示例）',
      'คณะมนุษยศาสตร์และการจัดการการท่องเที่ยว (ตัวอย่าง)': '人文与旅游管理学院（示例）',
    },
  },
};

export function localizeUnitName(unitName: string, locale: Locale): string {
  return TRANSLATIONS[locale].demoUnits[unitName] ?? unitName;
}

export function localizeDemoEvent(event: EventDTO, locale: Locale): {title: string; description: string} {
  const mapped = TRANSLATIONS[locale].demoEventsLocale[event.eventId];
  if (mapped) {
    return mapped;
  }
  return {
    title: locale === 'en' ? event.titleEn : event.titleTh,
    description: event.description,
  };
}
