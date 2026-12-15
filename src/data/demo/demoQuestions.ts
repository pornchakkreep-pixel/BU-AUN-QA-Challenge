import type {SampleQuestionPreview} from '../../types/quest';

interface RawQuestionSpec {
  topic: [string, string, string];
  prompt: [string, string, string];
  choices: [string[], string[], string[]];
}

function buildQuestions(
  eventId: string,
  prefix: string,
  specs: readonly RawQuestionSpec[]
): SampleQuestionPreview[] {
  return specs.map((item, idx) => ({
    questionId: `${prefix}-${String(idx + 1).padStart(2, '0')}`,
    eventId,
    order: idx + 1,
    topic: {
      th: item.topic[0],
      en: item.topic[1],
      zh: item.topic[2],
    },
    prompt: {
      th: item.prompt[0],
      en: item.prompt[1],
      zh: item.prompt[2],
    },
    choices: {
      th: item.choices[0],
      en: item.choices[1],
      zh: item.choices[2],
    },
  }));
}

const AUNQA_SPECS: readonly RawQuestionSpec[] = [
  {
    topic: ['หลักการ AUN-QA', 'AUN-QA Core Principle', 'AUN-QA 核心原则'],
    prompt: [
      'กรอบการประกันคุณภาพระดับหลักสูตรของ AUN-QA Version 4.0 ประกอบด้วยเกณฑ์หลักทั้งหมดกี่ข้อ (Criteria)?',
      'How many main criteria are included in the AUN-QA Programme-level framework (Version 4.0)?',
      'AUN-QA 4.0 专业层面的质量评估框架共包含多少项主要准则？',
    ],
    choices: [
      ['6 เกณฑ์หลัก', '8 เกณฑ์หลัก', '11 เกณฑ์หลัก', '15 เกณฑ์หลัก'],
      ['6 Criteria', '8 Criteria', '11 Criteria', '15 Criteria'],
      ['6 项准则', '8 项准则', '11 项准则', '15 项准则'],
    ],
  },
  {
    topic: ['ผลลัพธ์การเรียนรู้', 'Learning Outcomes', '学习成果'],
    prompt: [
      'เกณฑ์ข้อที่ 1 ของ AUN-QA มุ่งเน้นการประเมินเรื่องใดเป็นสำคัญ?',
      'What is the primary focus of Criterion 1 in AUN-QA?',
      'AUN-QA 准则第 1 项主要评估的核心内容是什么？',
    ],
    choices: [
      [
        'Expected Learning Outcomes (ผลลัพธ์การเรียนรู้ที่คาดหวัง)',
        'สิ่งอำนวยความสะดวกและห้องปฏิบัติการ',
        'งบประมาณวิจัยประจำปี',
        'จำนวนรางวัลระดับนานาชาติ',
      ],
      [
        'Expected Learning Outcomes',
        'Facilities and Laboratories',
        'Annual Research Budget',
        'International Awards Count',
      ],
      ['预期学习成果 (ELOs)', '教学设施与实验室', '年度科研预算', '国际奖项数量'],
    ],
  },
  {
    topic: ['โครงสร้างหลักสูตร', 'Programme Structure', '课程结构'],
    prompt: [
      'การออกแบบรายวิชาและลำดับการเรียนรู้ให้สอดคล้องกับผลลัพธ์การเรียนรู้เรียกว่าแนวคิดใด?',
      'Aligning learning outcomes, teaching methods, and assessment is known as what concept?',
      '将学习成果、教学方法与评估方式保持一致的设计理念称为什么？',
    ],
    choices: [
      [
        'Constructive Alignment',
        'Random Sampling',
        'Budget Allocation',
        'Administrative Control',
      ],
      [
        'Constructive Alignment',
        'Random Sampling',
        'Budget Allocation',
        'Administrative Control',
      ],
      ['建构性对齐 (Constructive Alignment)', '随机抽样', '预算分配', '行政控制'],
    ],
  },
  {
    topic: ['การประเมินผู้เรียน', 'Student Assessment', '学生评估'],
    prompt: [
      'เกณฑ์คุณภาพของเครื่องมือวัดและประเมินผลผู้เรียนที่ดีตามแนวทาง AUN-QA ควรคำนึงถึงเรื่องใด?',
      'Which qualities are essential for effective student assessment under AUN-QA?',
      '依据 AUN-QA 标准，有效的学生评估工具最应具备哪些特质？',
    ],
    choices: [
      [
        'ความตรง (Validity) ความเที่ยง (Reliability) และความยุติธรรม (Fairness)',
        'ความยาวของข้อสอบเพียงอย่างเดียว',
        'การออกข้อสอบจากความจำล้วน',
        'การไม่แจ้งเกณฑ์การให้คะแนนล่วงหน้า',
      ],
      [
        'Validity, Reliability, and Fairness',
        'Exam length only',
        'Pure rote memorization',
        'Withholding rubrics from students',
      ],
      ['效度、信度与公平性', '仅关注试卷长度', '纯死记硬背', '不提前公布评分标准'],
    ],
  },
  {
    topic: ['ผู้มีส่วนได้ส่วนเสีย', 'Stakeholders', '利益相关方'],
    prompt: [
      'กลุ่มใดถือเป็น Stakeholder สำคัญในการทบทวนและพัฒนาผลลัพธ์การเรียนรู้ของหลักสูตร?',
      'Which groups are key stakeholders when reviewing programme learning outcomes?',
      '在修订专业预期学习成果时，以下哪类群体属于关键利益相关方？',
    ],
    choices: [
      [
        'ผู้เรียน ศิษย์เก่า ผู้ใช้บัณฑิต และคณาจารย์',
        'ฝ่ายจัดซื้อพัสดุเพียงฝ่ายเดียว',
        'ผู้ให้บริการเครือข่ายอินเทอร์เน็ต',
        'เฉพาะผู้บริหารระดับภายนอกที่ไม่เกี่ยวข้องกับสาขา',
      ],
      [
        'Students, alumni, employers, and faculty',
        'Procurement office only',
        'External internet vendors',
        'Unrelated external observers only',
      ],
      ['学生、校友、雇主与教师', '仅采购部门', '外部网络供应商', '无关的外部观察员'],
    ],
  },
  {
    topic: ['คณาจารย์', 'Academic Staff', '师资队伍'],
    prompt: [
      'การประเมินด้านคณาจารย์ (Academic Staff) ใน AUN-QA พิจารณาประเด็นใดร่วมด้วย?',
      'Which aspects are evaluated under the Academic Staff criterion in AUN-QA?',
      'AUN-QA 在评估师资队伍准则时重点考察哪方面内容？',
    ],
    choices: [
      [
        'คุณวุฒิ ภาระงาน การพัฒนาศักยภาพ และสมรรถนะการสอน',
        'สีของชุดประจำคณะ',
        'จำนวนที่จอดรถส่วนตัว',
        'ระยะเวลาการเดินทางมาทำงาน',
      ],
      [
        'Qualifications, workload, development, and teaching competence',
        'Faculty uniform color',
        'Private parking spaces',
        'Commuting distance',
      ],
      ['学历资历、工作量、教师发展与教学能力', '学院制服颜色', '私人停车位数量', '通勤距离'],
    ],
  },
  {
    topic: ['บริการสนับสนุน', 'Student Support', '学生支持'],
    prompt: [
      'ระบบอาจารย์ที่ปรึกษาและการดูแลสุขภาวะนักศึกษาเชื่อมโยงกับองค์ประกอบใดใน AUN-QA?',
      'Academic advising and student well-being services fall under which AUN-QA focus area?',
      '学业导师制与学生心理健康支持服务属于 AUN-QA 哪一项评估重点？',
    ],
    choices: [
      [
        'การสนับสนุนผู้เรียนและบริการให้คำปรึกษา (Student Advice and Support)',
        'การจัดซื้อครุภัณฑ์สำนักงาน',
        'การซ่อมบำรุงลานจอดรถ',
        'การจัดทำป้ายประชาสัมพันธ์ภายนอก',
      ],
      [
        'Student Advice and Support',
        'Office furniture procurement',
        'Parking lot maintenance',
        'Outdoor billboard design',
      ],
      ['学生指导与支持服务', '办公家具采购', '停车场维护', '户外广告牌设计'],
    ],
  },
  {
    topic: ['ระดับการประเมิน', 'Rating Scale', '评分等级'],
    prompt: [
      'มาตราส่วนคะแนน (Rating Scale) ของการตรวจประเมิน AUN-QA มีช่วงคะแนนเท่าใด?',
      'What is the official rating scale range used in AUN-QA assessments?',
      'AUN-QA 官方评估所使用的评分等级范围是多少？',
    ],
    choices: [
      ['1 ถึง 7 ระดับ', '1 ถึง 3 ระดับ', '0 ถึง 100 คะแนน', 'A ถึง F'],
      ['1 to 7 scale', '1 to 3 scale', '0 to 100 points', 'A to F grades'],
      ['1 至 7 分制', '1 至 3 分制', '0 至 100 分', 'A 至 F 等级'],
    ],
  },
  {
    topic: ['มาตรฐานระดับ 4', 'Benchmark Level 4', '基准 4 级'],
    prompt: [
      'คะแนนระดับ 4 ในเกณฑ์การประเมิน AUN-QA หมายถึงระดับคุณภาพใด?',
      'In the AUN-QA rating scale, what does Level 4 represent?',
      '在 AUN-QA 评分标准中，第 4 级代表什么质量水平？',
    ],
    choices: [
      [
        'ดำเนินการได้ตามเกณฑ์มาตรฐานของ AUN-QA อย่างเป็นระบบ (Adequate as expected)',
        'ยังไม่เริ่มดำเนินการใดๆ',
        'ต้องปิดหลักสูตรทันที',
        'ความเป็นเลิศระดับโลก (World-class)',
      ],
      [
        'Adequate as expected (meets AUN-QA requirements)',
        'No evidence or action taken',
        'Immediate programme closure',
        'World-class role model (Level 7)',
      ],
      ['达到 AUN-QA 预期标准 (Adequate as expected)', '尚未采取任何行动', '立即停办专业', '世界级标杆'],
    ],
  },
  {
    topic: ['การพัฒนาต่อเนื่อง', 'Continuous Improvement', '持续改进'],
    prompt: [
      'เหตุใดหลักสูตรจึงต้องจัดทำรายงานการประเมินตนเอง (SAR) อย่างสม่ำเสมอ?',
      'Why does a programme prepare a Self-Assessment Report (SAR) regularly?',
      '为什么各专业需要定期编写自我评估报告 (SAR)？',
    ],
    choices: [
      [
        'เพื่อสะท้อนจุดแข็ง โอกาสพัฒนา และขับเคลื่อนคุณภาพอย่างต่อเนื่อง',
        'เพื่อเก็บเข้าแฟ้มโดยไม่นำไปใช้ปรับปรุง',
        'เพื่อใช้แทนแผนการสอนรายวิชา',
        'เพื่อลดจำนวนชั่วโมงเรียนของนักศึกษา',
      ],
      [
        'To reflect on strengths, improvement gaps, and drive continuous enhancement',
        'To archive documents without review',
        'To replace course syllabi',
        'To reduce student learning hours',
      ],
      ['反思优势与改进空间，推动持续质量提升', '仅作归档而不使用', '替代课程教学大纲', '减少学生学习学时'],
    ],
  },
];

const PDCA_SPECS: readonly RawQuestionSpec[] = [
  {
    topic: ['ขั้นตอน Plan', 'Plan Stage', '计划阶段 (Plan)'],
    prompt: [
      'ในวงจร PDCA ขั้นตอน Plan (P) เริ่มต้นด้วยกิจกรรมใดสำคัญที่สุด?',
      'In the PDCA cycle, what is the critical first step of the Plan (P) stage?',
      '在 PDCA 循环中，Plan（计划）阶段最关键的第一步是什么？',
    ],
    choices: [
      [
        'วิเคราะห์ปัญหา กำหนดเป้าหมาย และวางแผนตัวชี้วัด',
        'แจกประกาศนียบัตรทันที',
        'ยกเลิกการเก็บข้อมูลเดิมทั้งหมด',
        'สรุปผลลัพธ์ก่อนเริ่มลงมือทำ',
      ],
      [
        'Analyze gaps, set clear objectives, and define metrics',
        'Issue certificates immediately',
        'Delete all baseline records',
        'Publish final outcomes before acting',
      ],
      ['分析现状差距、设定目标并明确衡量指标', '立即颁发证书', '删除所有基线数据', '在行动前发布结果'],
    ],
  },
  {
    topic: ['ขั้นตอน Do', 'Do Stage', '执行阶段 (Do)'],
    prompt: [
      'ระหว่างดำเนินการตามแผนในขั้น Do (D) ควรทำสิ่งใดควบคู่กันไป?',
      'During the Do (D) stage, what practice should accompany implementation?',
      '在执行 Do（实施）阶段时，应当同步开展哪项工作？',
    ],
    choices: [
      [
        'บันทึกข้อมูลและหลักฐานการดำเนินงานจริงตามแผน',
        'เปลี่ยนเป้าหมายทุกชั่วโมงโดยไม่บันทึก',
        'งดการสื่อสารกับทีมงาน',
        'ข้ามขั้นตอนการตรวจสอบผล',
      ],
      [
        'Record execution data and operational evidence',
        'Change targets hourly without notes',
        'Halt team communication',
        'Skip verification steps',
      ],
      ['记录实施过程数据与实际佐证材料', '频繁更改目标且不留痕', '停止团队沟通', '跳过验证环节'],
    ],
  },
  {
    topic: ['ขั้นตอน Check', 'Check Stage', '检查阶段 (Check)'],
    prompt: [
      'หัวใจสำคัญของขั้นตอน Check (C) คือการเปรียบเทียบสิ่งใด?',
      'What is the core comparison performed during the Check (C) stage?',
      'Check（检查）阶段的核心对比工作是什么？',
    ],
    choices: [
      [
        'เปรียบเทียบผลลัพธ์จริงกับเป้าหมายและตัวชี้วัดที่ตั้งไว้',
        'เปรียบเทียบสีโลโก้ของแต่ละฝ่าย',
        'เปรียบเทียบเฉพาะจำนวนหน้าเอกสาร',
        'เปรียบเทียบเฉพาะความชอบส่วนตัว',
      ],
      [
        'Compare actual outcomes against planned targets and KPIs',
        'Compare department logo colors',
        'Count report page numbers only',
        'Personal opinions without data',
      ],
      ['将实际结果与预定目标和 KPI 进行对比', '对比各部门标志颜色', '仅统计报告页数', '仅凭个人主观偏好'],
    ],
  },
  {
    topic: ['ขั้นตอน Act', 'Act Stage', '处理阶段 (Act)'],
    prompt: [
      'เมื่อพบว่าแผนงานบรรลุเป้าหมายได้ดีในขั้น Act (A) ควรดำเนินการอย่างไรต่อ?',
      'When Check shows a plan succeeded, what should happen in the Act (A) stage?',
      '当检查结果表明方案达成目标时，在 Act（处理）阶段应当怎么做？',
    ],
    choices: [
      [
        'กำหนดเป็นมาตรฐานการปฏิบัติงาน (Standardize) และต่อยอดรอบใหม่',
        'หยุดพัฒนาตลอดไป',
        'ลบคู่มือการทำงานทิ้ง',
        'เริ่มสุ่มวิธีการใหม่โดยไม่ใช้บทเรียนเดิม',
      ],
      [
        'Standardize the successful practice and initiate the next cycle',
        'Stop all future improvements',
        'Discard operational guidelines',
        'Ignore lessons learned',
      ],
      ['将成功做法标准化并开启新一轮改进循环', '永久停止改进', '丢弃操作指南', '忽略历史经验'],
    ],
  },
  {
    topic: ['Root Cause', 'Root Cause Analysis', '根本原因分析'],
    prompt: [
      'เครื่องมือใดนิยมใช้หาสาเหตุรากเหง้าของปัญหาก่อนวางแผนแก้ไข?',
      'Which tool is commonly used to identify root causes before designing fixes?',
      '在制定改进方案前，通常使用哪种工具来查找问题的根本原因？',
    ],
    choices: [
      [
        'แผนภูมิก้างปลา (Fishbone) และ 5 Whys',
        'การโยนเหรียญเสี่ยงทาย',
        'การตั้งชื่อโครงการใหม่เพียงอย่างเดียว',
        'การเพิ่มจำนวนประชุมโดยไม่มีวาระ',
      ],
      [
        'Fishbone Diagram and 5 Whys',
        'Coin flip',
        'Renaming the project only',
        'Unstructured meetings',
      ],
      ['鱼骨图与 5 Whys 分析法', '抛硬币决定', '仅更改项目名称', '无议程的会议'],
    ],
  },
  {
    topic: ['เป้าหมาย SMART', 'SMART Goals', 'SMART 目标原则'],
    prompt: [
      'ตัวอักษร M ในเกณฑ์ตั้งเป้าหมาย SMART หมายถึงข้อใด?',
      'In SMART goal setting, what does the letter "M" stand for?',
      '在 SMART 目标原则中，字母“M”代表什么含义？',
    ],
    choices: [
      [
        'Measurable (วัดผลได้เป็นรูปธรรม)',
        'Mandatory (บังคับทุกกรณี)',
        'Minimal (น้อยที่สุด)',
        'Mystery (ไม่เปิดเผย)',
      ],
      ['Measurable', 'Mandatory', 'Minimal', 'Mystery'],
      ['可衡量的 (Measurable)', '强制性的', '最小化的', '保密的'],
    ],
  },
  {
    topic: ['ตัวชี้วัดนำและตาม', 'Leading vs Lagging', '领先与滞后指标'],
    prompt: [
      'ข้อใดเป็นตัวอย่างของ Leading Indicator ในการเตรียมความพร้อมกิจกรรมอบรม?',
      'Which is an example of a Leading Indicator for training readiness?',
      '以下哪项属于培训活动筹备中的领先指标（Leading Indicator）？',
    ],
    choices: [
      [
        'อัตราผู้ลงทะเบียนและผู้ทดลองเล่น Practice ก่อนวันงาน',
        'คะแนนความพึงพอใจหลังจบงานไปแล้ว 3 เดือน',
        'จำนวนใบประกาศนียบัตรที่พิมพ์หลังปิดโครงการ',
        'รายงานสรุปงบประมาณสิ้นปี',
      ],
      [
        'Pre-event registration and Practice completion rate',
        'Satisfaction survey 3 months post-event',
        'Certificates printed after closure',
        'Year-end budget summary',
      ],
      ['活动前的报名率与练习模式完成率', '活动结束 3 个月后的满意度', '项目结项后打印的证书数', '年终预算总结'],
    ],
  },
  {
    topic: ['การควบคุมเอกสาร', 'Evidence & Traceability', '佐证可追溯性'],
    prompt: [
      'เหตุใดการเก็บหลักฐานเชิงประจักษ์ (Evidence) จึงสำคัญในวงจรคุณภาพ?',
      'Why is maintaining verifiable evidence essential in quality management?',
      '为什么在质量管理循环中保存可验证的佐证材料至关重要？',
    ],
    choices: [
      [
        'ช่วยให้ตรวจสอบย้อนกลับได้จริงและใช้เรียนรู้ร่วมกันในทีม',
        'เพื่อให้ตู้เก็บเอกสารเต็มเร็วขึ้น',
        'เพื่อปกปิดข้อมูลจากการประเมิน',
        'เพื่อหลีกเลี่ยงการวัดผล',
      ],
      [
        'Enables auditability, transparency, and team learning',
        'To fill filing cabinets faster',
        'To hide operational data',
        'To avoid measuring outcomes',
      ],
      ['确保可追溯性、透明度与团队经验传承', '为了装满文件柜', '隐藏运行数据', '逃避效果评估'],
    ],
  },
  {
    topic: ['รอบการทบทวน', 'Review Cadence', '复盘周期'],
    prompt: [
      'การทบทวนหลังจบกิจกรรมทันที (After Action Review: AAR) ช่วยเรื่องใดมากที่สุด?',
      'What is the main benefit of conducting an After Action Review (AAR) right after an event?',
      '活动结束后立即开展复盘（After Action Review）的最大价值是什么？',
    ],
    choices: [
      [
        'เก็บข้อค้นพบขณะที่ข้อมูลและประสบการณ์ยังสดใหม่เพื่อปรับรอบถัดไป',
        'เพื่อตำหนิผู้ปฏิบัติงานรายบุคคล',
        'เพื่อยกเลิกกิจกรรมในปีหน้า',
        'เพื่อข้ามการจัดทำรายงานผล',
      ],
      [
        'Capture fresh insights immediately to improve the next cycle',
        'Blame individual team members',
        'Cancel next year’s event',
        'Skip formal outcome reporting',
      ],
      ['趁记忆犹新及时总结经验教训以优化下一轮', '追究个人责任', '取消明年活动', '跳过正式总结'],
    ],
  },
  {
    topic: ['Pilot Test', 'Small-Scale Trial', '小规模试点'],
    prompt: [
      'ก่อนขยายผลแนวทางใหม่ทั้งมหาวิทยาลัย ควรเริ่มในขั้น Do ด้วยวิธีใด?',
      'Before scaling a new workflow university-wide, how should the Do stage begin?',
      '在全校推广新流程前，Do 阶段应采用何种方式起步？',
    ],
    choices: [
      [
        'ทดลองนำร่อง (Pilot Test) ในกลุ่มเล็กเพื่อลดความเสี่ยง',
        'บังคับใช้ทันทีโดยไม่ทดสอบ',
        'งดรับฟังความคิดเห็นผู้ใช้งาน',
        'ไม่ต้องเตรียมแผนสำรอง',
      ],
      [
        'Run a controlled small-scale pilot to reduce risk',
        'Force full rollout without testing',
        'Ignore user feedback',
        'Skip contingency planning',
      ],
      ['开展小范围试点以降低风险并收集反馈', '未经测试强制全面推行', '忽略用户反馈', '不做应急预案'],
    ],
  },
  {
    topic: ['การแก้ไขเชิงป้องกัน', 'Preventive Action', '预防性措施'],
    prompt: [
      'ความแตกต่างระหว่าง Corrective Action กับ Preventive Action คือข้อใด?',
      'What distinguishes Preventive Action from Corrective Action?',
      '预防措施（Preventive Action）与纠正措施（Corrective Action）的区别是什么？',
    ],
    choices: [
      [
        'Preventive Action ป้องกันความเสี่ยงก่อนเกิดเหตุ ส่วน Corrective แก้ไขหลังพบปัญหา',
        'ทั้งสองคำหมายถึงการไม่ทำอะไรเลย',
        'Preventive ใช้เฉพาะฝ่ายอาคารสถานที่',
        'Corrective ทำก่อนเกิดความเสี่ยงเสมอ',
      ],
      [
        'Preventive prevents potential issues; Corrective addresses existing issues',
        'Both mean taking no action',
        'Preventive applies only to facilities',
        'Corrective always occurs before issues',
      ],
      ['预防措施在问题发生前防患未然，纠正措施在问题发生后予以整改', '两者均表示不采取行动', '预防仅限物业部门', '纠正总是在风险前执行'],
    ],
  },
  {
    topic: ['Kaizen', 'Continuous Culture', '持续改进文化'],
    prompt: [
      'แนวคิด Kaizen ที่เชื่อมโยงกับ PDCA เน้นหลักการใด?',
      'The Kaizen philosophy paired with PDCA emphasizes which principle?',
      '与 PDCA 相结合的改善（Kaizen）理念强调哪项原则？',
    ],
    choices: [
      [
        'การปรับปรุงทีละน้อยอย่างต่อเนื่องโดยการมีส่วนร่วมของทุกคน',
        'รอให้เกิดวิกฤตใหญ่แล้วค่อยเปลี่ยนทั้งหมด',
        'ให้ผู้บริหารทำเพียงคนเดียว',
        'เปลี่ยนแปลงเฉพาะเมื่อมีการตรวจประเมิน',
      ],
      [
        'Continuous incremental improvements involving everyone',
        'Wait for major crises before acting',
        'Only executives participate',
        'Improve only during external audits',
      ],
      ['全员参与的持续渐进式改进', '等发生重大危机再彻底改变', '仅由高层单独推进', '仅在外部审查时改进'],
    ],
  },
];

const EDPEX_SPECS: readonly RawQuestionSpec[] = [
  {
    topic: ['โครงสร้าง EdPEx', 'EdPEx Structure', 'EdPEx 框架结构'],
    prompt: [
      'เกณฑ์คุณภาพการศึกษาเพื่อการดำเนินการที่เป็นเลิศ (EdPEx) แบ่งเป็นกี่หมวด (Categories)?',
      'How many categories make up the EdPEx Education Criteria for Performance Excellence?',
      '教育卓越绩效准则（EdPEx）共分为多少个评估类别（Categories）？',
    ],
    choices: [
      ['7 หมวด', '4 หมวด', '9 หมวด', '12 หมวด'],
      ['7 Categories', '4 Categories', '9 Categories', '12 Categories'],
      ['7 个类别', '4 个类别', '9 个类别', '12 个类别'],
    ],
  },
  {
    topic: ['หมวด 1 การนำองค์กร', 'Category 1: Leadership', '类别 1：领导力'],
    prompt: [
      'หมวดที่ 1 ของเกณฑ์ EdPEx ครอบคลุมเรื่องใด?',
      'What is the focus of EdPEx Category 1?',
      'EdPEx 第 1 类别主要考察什么？',
    ],
    choices: [
      [
        'การนำองค์กร (Leadership) และธรรมาภิบาล',
        'การจัดการคลังพัสดุ',
        'ผลสัมฤทธิ์ทางการเงินเพียงอย่างเดียว',
        'ระบบไฟฟ้าสำรอง',
      ],
      [
        'Leadership and Governance',
        'Warehouse inventory',
        'Financial ratios only',
        'Backup power generators',
      ],
      ['领导力与组织治理', '仓库物资管理', '仅关注财务比率', '备用电源系统'],
    ],
  },
  {
    topic: ['หมวด 2 กลยุทธ์', 'Category 2: Strategy', '类别 2：战略'],
    prompt: [
      'หมวดที่ 2 (Strategy) พิจารณาทั้งการจัดทำกลยุทธ์และสิ่งใดควบคู่กัน?',
      'EdPEx Category 2 (Strategy) evaluates both strategy development and what else?',
      'EdPEx 第 2 类别（战略）除了考察战略制定外，还评估哪一方面？',
    ],
    choices: [
      [
        'การนำกลยุทธ์ไปสู่การปฏิบัติ (Strategy Implementation)',
        'การจัดซื้ออาหารว่าง',
        'การตกแต่งห้องประชุม',
        'การตั้งชื่อทีมกีฬา',
      ],
      [
        'Strategy Implementation',
        'Catering procurement',
        'Conference room decor',
        'Sports team naming',
      ],
      ['战略实施与落地执行', '茶歇采购', '会议室装饰', '运动队命名'],
    ],
  },
  {
    topic: ['หมวด 3 ลูกค้า', 'Category 3: Customers', '类别 3：顾客与学生'],
    prompt: [
      'ในบริบทอุดมศึกษา “ลูกค้า” (Customers) ตามหมวด 3 ของ EdPEx หมายถึงกลุ่มใด?',
      'In higher education under EdPEx Category 3, who are considered "Customers"?',
      '在高等教育 EdPEx 第 3 类别中，“顾客（Customers）”主要指哪些群体？',
    ],
    choices: [
      [
        'ผู้เรียนและผู้มีส่วนได้ส่วนเสียกลุ่มสำคัญอื่นๆ (เช่น ผู้ใช้บัณฑิต)',
        'เฉพาะผู้ขายอุปกรณ์สำนักงาน',
        'เฉพาะคู่แข่งทางการศึกษา',
        'บุคคลทั่วไปที่ไม่รู้จักสถาบัน',
      ],
      [
        'Students and other key stakeholders (e.g., employers)',
        'Office supply vendors only',
        'Academic competitors only',
        'Unrelated passersby',
      ],
      ['学生以及其他关键利益相关方（如雇主）', '仅办公设备供应商', '仅竞争院校', '无关路人'],
    ],
  },
  {
    topic: ['หมวด 4 การวัด วิเคราะห์', 'Category 4: Measurement', '类别 4：测量与知识管理'],
    prompt: [
      'หมวดที่ 4 ของ EdPEx มุ่งเน้นบทบาทของข้อมูลและการจัดการความรู้อย่างไร?',
      'How does EdPEx Category 4 frame measurement, analysis, and knowledge management?',
      'EdPEx 第 4 类别如何定位数据测量、分析与知识管理的作用？',
    ],
    choices: [
      [
        'ใช้ข้อมูลที่เชื่อถือได้สนับสนุนการตัดสินใจและพัฒนานวัตกรรม',
        'เก็บข้อมูลไว้โดยไม่นำมาวิเคราะห์',
        'ใช้เฉพาะความรู้สึกของผู้ตัดสินใจ',
        'ลบข้อมูลเก่าทิ้งทุกสิ้นเดือน',
      ],
      [
        'Use reliable data to drive decision-making and innovation',
        'Store raw data without analysis',
        'Rely purely on intuition',
        'Purge historical records monthly',
      ],
      ['以可靠数据支撑决策与创新', '仅存数据不分析', '仅凭直觉决策', '每月清空历史记录'],
    ],
  },
  {
    topic: ['หมวด 5 บุคลากร', 'Category 5: Workforce', '类别 5：员工与教职员'],
    prompt: [
      'หมวดที่ 5 (Workforce) ให้ความสำคัญกับเรื่องใดของบุคลากร?',
      'What does EdPEx Category 5 (Workforce) emphasize for faculty and staff?',
      'EdPEx 第 5 类别（员工队伍）重点关注教职员工的哪些方面？',
    ],
    choices: [
      [
        'สภาพแวดล้อมการทำงานและการสร้างความผูกพันของบุคลากร (Engagement)',
        'การเพิ่มเอกสารซ้ำซ้อน',
        'การลดเวลาพักผ่อน',
        'การงดอบรมพัฒนาทักษะ',
      ],
      [
        'Workforce environment and workforce engagement',
        'Adding redundant paperwork',
        'Reducing rest breaks',
        'Stopping skill development',
      ],
      ['工作环境与员工敬业度/投入度', '增加重复文书工作', '削减休息时间', '停止技能培训'],
    ],
  },
  {
    topic: ['หมวด 6 ระบบปฏิบัติการ', 'Category 6: Operations', '类别 6：运营'],
    prompt: [
      'หมวดที่ 6 (Operations) ครอบคลุมกระบวนการใดในสถาบันอุดมศึกษา?',
      'Which processes are covered under EdPEx Category 6 (Operations)?',
      'EdPEx 第 6 类别（运营）涵盖高校中的哪些核心流程？',
    ],
    choices: [
      [
        'การออกแบบ จัดการ และปรับปรุงกระบวนการหลักและกระบวนการสนับสนุน',
        'การออกแบบโลโก้ประจำปีเท่านั้น',
        'การจัดงานเลี้ยงสังสรรค์ประจำเดือน',
        'การตั้งรหัสผ่าน Wi-Fi สาธารณะ',
      ],
      [
        'Designing, managing, and improving key work processes',
        'Annual logo redesigns only',
        'Monthly social parties',
        'Public Wi-Fi password rotation',
      ],
      ['关键工作流程的设计、管理与持续改进', '仅年度标志设计', '每月联谊聚会', '公共 Wi-Fi 密码设置'],
    ],
  },
  {
    topic: ['หมวด 7 ผลลัพธ์', 'Category 7: Results', '类别 7：结果'],
    prompt: [
      'หมวดที่ 7 ของ EdPEx มีสัดส่วนคะแนนสูงสุดถึงประมาณกี่คะแนนจาก 1,000 คะแนน?',
      'Out of 1,000 total EdPEx points, approximately how many points are allocated to Category 7 (Results)?',
      '在 EdPEx 总分 1,000 分中，第 7 类别（结果）约占多少分？',
    ],
    choices: [
      ['450 คะแนน', '100 คะแนน', '150 คะแนน', '50 คะแนน'],
      ['450 points', '100 points', '150 points', '50 points'],
      ['450 分', '100 分', '150 分', '50 分'],
    ],
  },
  {
    topic: ['ADLI', 'ADLI Process Evaluation', 'ADLI 过程评价'],
    prompt: [
      'ตัวย่อ ADLI ที่ใช้ประเมินมิติ “กระบวนการ” (Process) ในหมวด 1–6 หมายถึงอะไร?',
      'What does the ADLI acronym stand for when evaluating EdPEx Processes (Categories 1–6)?',
      '用于评估 EdPEx 第 1–6 类“过程（Process）”维度的 ADLI 代表什么？',
    ],
    choices: [
      [
        'Approach, Deployment, Learning, Integration',
        'Action, Design, Limit, Index',
        'Audit, Draft, List, Input',
        'Approve, Delay, Lock, Ignore',
      ],
      [
        'Approach, Deployment, Learning, Integration',
        'Action, Design, Limit, Index',
        'Audit, Draft, List, Input',
        'Approve, Delay, Lock, Ignore',
      ],
      ['方法、展开、学习、整合 (ADLI)', '行动、设计、限制、索引', '审计、起草、列表、输入', '批准、延迟、锁定、忽略'],
    ],
  },
  {
    topic: ['LeTCI', 'LeTCI Results Evaluation', 'LeTCI 结果评价'],
    prompt: [
      'ตัวย่อ LeTCI ใช้ประเมินหมวดใดในเกณฑ์ EdPEx?',
      'Which EdPEx category is evaluated using the LeTCI dimensions (Levels, Trends, Comparisons, Integration)?',
      'LeTCI（水平、趋势、对比、整合）用于评估 EdPEx 的哪一类别？',
    ],
    choices: [
      [
        'หมวด 7 ผลลัพธ์ (Results)',
        'หมวด 1 การนำองค์กร',
        'โครงร่างองค์กร (Organizational Profile)',
        'ภาคผนวกข้อมูลดิบ',
      ],
      [
        'Category 7: Results',
        'Category 1: Leadership',
        'Organizational Profile',
        'Raw Appendix',
      ],
      ['第 7 类别：结果 (Results)', '第 1 类别：领导力', '组织概况', '原始数据附录'],
    ],
  },
  {
    topic: ['Organizational Profile', 'Organizational Profile', '组织概况'],
    prompt: [
      'เหตุใด “โครงร่างองค์กร” (Organizational Profile) จึงเป็นจุดเริ่มต้นของการประเมิน EdPEx?',
      'Why is the Organizational Profile considered the starting point of an EdPEx assessment?',
      '为什么“组织概况（Organizational Profile）”是开展 EdPEx 评估的起点？',
    ],
    choices: [
      [
        'ช่วยให้เข้าใจบริบท พันธกิจ ความท้าทาย และความได้เปรียบเชิงกลยุทธ์ขององค์กร',
        'ใช้เพื่อคำนวณค่าไฟฟ้าประจำอาคาร',
        'ใช้แทนแผนการสอนของอาจารย์',
        'เป็นส่วนที่ไม่ต้องปรับปรุงตลอด 10 ปี',
      ],
      [
        'Clarifies organizational context, mission, key challenges, and strategic advantages',
        'Calculates building electricity bills',
        'Replaces faculty course plans',
        'Remains unchanged for 10 years',
      ],
      ['明晰组织背景、使命、关键挑战与战略优势', '计算楼宇电费', '替代教师授课计划', '十年无需更新'],
    ],
  },
  {
    topic: ['Deployment', 'ADLI: Deployment', 'ADLI：展开 (Deployment)'],
    prompt: [
      'ตัวอักษร D (Deployment) ใน ADLI ประเมินเรื่องใด?',
      'What does "D" (Deployment) assess in the ADLI framework?',
      '在 ADLI 评价维度中，字母 D（Deployment 展开）评估什么？',
    ],
    choices: [
      [
        'แนวทางที่วางไว้ถูกนำไปปฏิบัติอย่างทั่วถึงและสม่ำเสมอในหน่วยงานที่เกี่ยวข้องเพียงใด',
        'จำนวนเงินบริจาคภายนอก',
        'ความหนาของเอกสารคู่มือ',
        'ระยะเวลาการพักเบรก',
      ],
      [
        'How consistently and broadly the approach is applied across relevant units',
        'External donations received',
        'Thickness of printed manuals',
        'Coffee break duration',
      ],
      ['方法在各相关单位贯彻应用的广度与一致性', '外部捐赠金额', '印刷手册厚度', '茶歇时长'],
    ],
  },
  {
    topic: ['Integration', 'ADLI: Integration', 'ADLI：整合 (Integration)'],
    prompt: [
      'ตัวอักษร I (Integration) ใน ADLI สะท้อนถึงระดับใดของกระบวนการ?',
      'What does "I" (Integration) reflect in ADLI?',
      'ADLI 中的“I（整合 Integration）”反映了流程达到何种成熟度？',
    ],
    choices: [
      [
        'กระบวนการเชื่อมโยงสอดคล้องกับความต้องการขององค์กรและหมวดอื่นๆ เป็นเนื้อเดียวกัน',
        'ทุกฝ่ายทำงานแยกขาดจากกันอย่างสมบูรณ์',
        'ไม่ต้องสื่อสารข้ามหน่วยงาน',
        'ใช้ระบบกระดาษและไฟล์ซ้ำซ้อน',
      ],
      [
        'Processes are aligned and harmonized across organizational needs and other categories',
        'Departments operate in total silos',
        'Zero cross-unit communication',
        'Duplicate disconnected files',
      ],
      ['各流程与组织需求及其他类别高度协同一致', '各部门完全孤立运作', '零跨部门沟通', '重复孤立的文件'],
    ],
  },
  {
    topic: ['Trends in LeTCI', 'LeTCI: Trends', 'LeTCI：趋势 (Trends)'],
    prompt: [
      'การพิจารณา “แนวโน้ม” (Trends) ในหมวด 7 ควรมีข้อมูลต่อเนื่องอย่างน้อยกี่ช่วงเวลาขึ้นไป?',
      'To demonstrate meaningful "Trends" in EdPEx Category 7, data should typically span at least how many periods?',
      '在评估第 7 类别的“趋势（Trends）”时，通常需要至少连续多少个周期的数据？',
    ],
    choices: [
      ['3 ปี/รอบขึ้นไป', '1 วัน', '1 สัปดาห์', 'เฉพาะจุดเดียวในปีล่าสุด'],
      ['3 or more periods/years', '1 day', '1 week', 'Single isolated point'],
      ['3 个及以上连续周期/年份', '1 天', '1 周', '仅最新单一时间点'],
    ],
  },
  {
    topic: ['Benchmarking', 'LeTCI: Comparisons', 'LeTCI：标杆对比'],
    prompt: [
      'องค์ประกอบ C (Comparisons) ใน LeTCI ช่วยให้องค์กรเห็นภาพใดชัดเจนขึ้น?',
      'What insight does "C" (Comparisons) in LeTCI provide to an organization?',
      'LeTCI 中的“C（对比 Comparisons）”帮助组织更清晰地了解什么？',
    ],
    choices: [
      [
        'สมรรถนะขององค์กรเมื่อเทียบกับคู่เทียบหรือเกณฑ์มาตรฐานภายนอก',
        'เปรียบเทียบชื่อห้องเรียนระหว่างชั้น',
        'เปรียบเทียบสีผนังอาคาร',
        'เปรียบเทียบจำนวนโพสต์โซเชียลที่ไม่เกี่ยวกับงาน',
      ],
      [
        'Organizational performance relative to peers and external benchmarks',
        'Classroom names across floors',
        'Building wall paint colors',
        'Off-topic social posts',
      ],
      ['本组织绩效与同行及外部标杆之间的差距与优势', '楼层教室名称对比', '外墙油漆颜色', '无关社交帖子数量'],
    ],
  },
];

// Fix EdPEx Question 8 choices (ensure clean 3-language tuple)
const EDPEX_SPECS_CLEAN: readonly RawQuestionSpec[] = EDPEX_SPECS.map((item, idx) =>
  idx === 7
    ? {
        topic: item.topic,
        prompt: item.prompt,
        choices: [
          ['450 คะแนน', '100 คะแนน', '150 คะแนน', '50 คะแนน'],
          ['450 points', '100 points', '150 points', '50 points'],
          ['450 分', '100 分', '150 分', '50 分'],
        ],
      }
    : item
);

const OBE_SPECS: readonly RawQuestionSpec[] = [
  {
    topic: ['หัวใจของ OBE', 'Core of OBE', 'OBE 核心理念'],
    prompt: [
      'Outcome-Based Education (OBE) เริ่มต้นการออกแบบหลักสูตรจากจุดใด?',
      'Where does Outcome-Based Education (OBE) begin when designing a curriculum?',
      '成果导向教育（OBE）在设计课程体系时从何处着手？',
    ],
    choices: [
      [
        'ผลลัพธ์การเรียนรู้ที่ผู้เรียนต้องทำได้จริงเมื่อสำเร็จการศึกษา',
        'รายชื่อหนังสือที่มีอยู่ในห้องสมุดเดิม',
        'ตารางว่างของห้องบรรยาย',
        'จำนวนหน้าของตำราเรียน',
      ],
      [
        'The clear outcomes learners must demonstrate upon graduation',
        'Existing books on library shelves',
        'Empty lecture room schedules',
        'Textbook page counts',
      ],
      ['毕业生应真实展现的明确学习成果', '图书馆现有藏书清单', '教室空闲时间表', '教材页数'],
    ],
  },
  {
    topic: ['PLO vs CLO', 'PLO vs CLO', 'PLO 与 CLO 关系'],
    prompt: [
      'ความสัมพันธ์ระหว่าง PLO (Programme Learning Outcomes) และ CLO (Course Learning Outcomes) คือข้อใด?',
      'How do PLOs (Programme Learning Outcomes) relate to CLOs (Course Learning Outcomes)?',
      '专业学习成果（PLO）与课程学习成果（CLO）之间是什么关系？',
    ],
    choices: [
      [
        'CLO ของแต่ละรายวิชาต้องสนับสนุนและต่อยอดให้บรรลุ PLO ของหลักสูตร',
        'PLO และ CLO ไม่มีความเกี่ยวข้องกัน',
        'CLO ใหญ่กว่าและครอบคลุมทั้งมหาวิทยาลัย',
        'กำหนด CLO ก่อนแล้วค่อยเดา PLO ภายหลัง',
      ],
      [
        'Course CLOs systematically scaffold and contribute to achieving programme PLOs',
        'PLOs and CLOs are unrelated',
        'CLOs override university vision',
        'CLOs are written randomly without PLO mapping',
      ],
      ['各门课程的 CLO 共同支撑并渐进达成专业的 PLO', 'PLO 与 CLO 毫无关联', 'CLO 范围大于 PLO', '先随意写 CLO 再拼凑 PLO'],
    ],
  },
  {
    topic: ['Curriculum Mapping', 'Curriculum Mapping', '课程矩阵映射'],
    prompt: [
      'ตาราง Curriculum Mapping ช่วยผู้พัฒนาหลักสูตรตรวจสอบเรื่องใด?',
      'What does a Curriculum Mapping matrix help programme designers verify?',
      '课程映射矩阵（Curriculum Mapping）帮助课程设计者核验什么？',
    ],
    choices: [
      [
        'ทุกรายวิชาร่วมกันครอบคลุม PLO ครบถ้วนและมีพัฒนาการที่เหมาะสม',
        'รายชื่อร้านอาหารรอบวิทยาเขต',
        'จำนวนหลอดไฟในห้องเรียน',
        'ค่าบำรุงรักษาเครื่องปรับอากาศ',
      ],
      [
        'All PLOs are adequately covered with progressive mastery across courses',
        'Campus restaurant directory',
        'Classroom light bulb count',
        'Air-conditioning maintenance cost',
      ],
      ['所有 PLO 均得到充分覆盖且在课程间形成递进掌握', '校园周边餐饮目录', '教室灯泡数量', '空调维修成本'],
    ],
  },
  {
    topic: ['Bloom Taxonomy', 'Bloom’s Taxonomy', '布鲁姆分类法'],
    prompt: [
      'ใน Bloom’s Taxonomy (Revised) ขั้นพุทธิพิสัยระดับสูงสุดคือขั้นใด?',
      'In the Revised Bloom’s Taxonomy cognitive domain, which level is the highest?',
      '在修订版布鲁姆认知目标分类法中，最高层级是哪一项？',
    ],
    choices: [
      ['Create (สร้างสรรค์)', 'Remember (จดจำ)', 'Understand (เข้าใจ)', 'Apply (ประยุกต์ใช้)'],
      ['Create', 'Remember', 'Understand', 'Apply'],
      ['创造 (Create)', '记忆 (Remember)', '理解 (Understand)', '应用 (Apply)'],
    ],
  },
  {
    topic: ['Action Verbs', 'Measurable Action Verbs', '可测量行为动词'],
    prompt: [
      'คำกริยาใดเหมาะสมสำหรับการเขียน CLO ที่วัดผลได้ชัดเจนที่สุด?',
      'Which action verb is best suited for writing a measurable CLO?',
      '以下哪组行为动词最适合用于撰写可明确衡量的课程学习成果（CLO）？',
    ],
    choices: [
      [
        'วิเคราะห์ ออกแบบ ประเมินค่า (Analyze, Design, Evaluate)',
        'เข้าใจลึกซึ้ง ซาบซึ้ง (Know, Appreciate)',
        'ตระหนัก (Be aware of)',
        'คุ้นเคย (Familiarize with)',
      ],
      [
        'Analyze, Design, Evaluate',
        'Know, Appreciate',
        'Be aware of',
        'Familiarize with',
      ],
      ['分析、设计、评价 (Analyze, Design, Evaluate)', '知道、欣赏', '意识到', '熟悉'],
    ],
  },
  {
    topic: ['Active Learning', 'Active Learning', '主动学习'],
    prompt: [
      'เหตุใด Active Learning จึงสอดคล้องกับแนวคิด OBE?',
      'Why does Active Learning pair naturally with Outcome-Based Education?',
      '为什么主动学习（Active Learning）与成果导向教育（OBE）高度契合？',
    ],
    choices: [
      [
        'เปิดโอกาสให้ผู้เรียนได้ลงมือปฏิบัติและแสดงสมรรถนะตามผลลัพธ์ที่ตั้งไว้',
        'ลดภาระการออกแบบกิจกรรมของผู้สอนทั้งหมด',
        'ไม่ต้องมีการประเมินผลระหว่างภาค',
        'ใช้การบรรยายทางเดียวตลอด 3 ชั่วโมง',
      ],
      [
        'Gives learners active practice to demonstrate targeted competencies',
        'Eliminates instructional planning',
        'Removes formative assessment',
        'Uses 3-hour one-way lectures exclusively',
      ],
      ['让学生通过实践演练真实展现目标能力', '省去教学设计环节', '无需过程性评估', '全程单向讲授'],
    ],
  },
  {
    topic: ['Formative Assessment', 'Formative Assessment', '形成性评价'],
    prompt: [
      'จุดประสงค์หลักของ Formative Assessment ระหว่างการเรียนการสอนคืออะไร?',
      'What is the primary purpose of Formative Assessment during a course?',
      '教学过程中实施形成性评价（Formative Assessment）的主要目的是什么？',
    ],
    choices: [
      [
        'ให้ข้อมูลป้อนกลับเพื่อพัฒนาการเรียนรู้ของนักศึกษาก่อนการตัดสินเกรดปลายภาค',
        'ใช้ตัดเกรด F ตั้งแต่สัปดาห์แรก',
        'เพื่อไม่ให้นักศึกษารู้พัฒนาการของตนเอง',
        'ใช้แทนการเข้าชั้นเรียนทั้งหมด',
      ],
      [
        'Provide timely feedback to improve student learning before final grading',
        'Assign failing grades in week one',
        'Hide progress from students',
        'Replace all class participation',
      ],
      ['在期末评定前提供及时反馈以促进学习改进', '第一周即判不及格', '向学生隐瞒进度', '替代全部课堂参与'],
    ],
  },
  {
    topic: ['Summative Assessment', 'Summative Assessment', '总结性评价'],
    prompt: [
      'ข้อใดคือบทบาทของ Summative Assessment?',
      'What is the primary role of Summative Assessment?',
      '总结性评价（Summative Assessment）的核心作用是什么？',
    ],
    choices: [
      [
        'ประเมินสรุปผลการบรรลุผลลัพธ์การเรียนรู้เมื่อสิ้นสุดหน่วยหรือรายวิชา',
        'ตรวจสอบความพร้อมก่อนเปิดเทอมเท่านั้น',
        'เก็บข้อมูลอุณหภูมิห้องเรียน',
        'การแนะนำตัวในคาบแรก',
      ],
      [
        'Evaluate overall achievement of learning outcomes at the end of a unit or course',
        'Pre-semester icebreaker only',
        'Log classroom temperature',
        'First-day introductions',
      ],
      ['在单元或课程结束时综合检验学习成果的达成度', '仅作开学期前破冰', '记录教室温度', '首日自我介绍'],
    ],
  },
  {
    topic: ['Rubrics', 'Scoring Rubrics', '评分量规 (Rubrics)'],
    prompt: [
      'การมี Rubric ที่ชัดเจนช่วยยกระดับคุณภาพการประเมินในด้านใด?',
      'How do clear Scoring Rubrics improve assessment quality?',
      '明确的评分量规（Rubrics）如何提升评估质量？',
    ],
    choices: [
      [
        'เพิ่มความโปร่งใส ความสม่ำเสมอระหว่างผู้ตรวจ และช่วยให้ผู้เรียนเห็นเกณฑ์ความสำเร็จ',
        'ทำให้การให้คะแนนขึ้นอยู่กับอารมณ์ของผู้ตรวจ',
        'ปิดบังเกณฑ์ความคาดหวังจากผู้เรียน',
        'ลดความเชื่อมโยงกับ CLO',
      ],
      [
        'Improves transparency, inter-rater consistency, and learner clarity',
        'Makes grading depend on mood',
        'Hides expectations from learners',
        'Disconnects tasks from CLOs',
      ],
      ['提高评分透明度、评分者一致性并让学生明确成功标准', '使评分受情绪左右', '隐藏评分期待', '脱离课程目标'],
    ],
  },
  {
    topic: ['Authentic Assessment', 'Authentic Assessment', '真实性评估'],
    prompt: [
      'ข้อใดเป็นตัวอย่างของการประเมินตามสภาพจริง (Authentic Assessment)?',
      'Which is an example of Authentic Assessment?',
      '以下哪项属于真实性评估（Authentic Assessment）的示例？',
    ],
    choices: [
      [
        'การทำโครงงานหรือแก้โจทย์กรณีศึกษาจริงที่สะท้อนบริบทวิชาชีพ',
        'การคัดลอกนิยามจากตำราคำต่อคำ',
        'การทายคำตอบแบบสุ่ม',
        'การเช็กชื่อเข้าห้องเพียงอย่างเดียว',
      ],
      [
        'Real-world capstone projects or professional case simulations',
        'Copying textbook definitions verbatim',
        'Random multiple-choice guessing',
        'Attendance roll-call only',
      ],
      ['真实情境项目或贴近职场实际的案例解决任务', '逐字抄写教材定义', '随机猜题', '仅凭点名考勤'],
    ],
  },
  {
    topic: ['Feedback Loop', 'Closing the Loop', '闭环反馈'],
    prompt: [
      'การ “ปิดวงจร” (Closing the Loop) ใน OBE หมายถึงการนำข้อมูลใดไปใช้ปรับปรุงการสอน?',
      'What does "Closing the Loop" in OBE require instructors and programmes to do?',
      '在 OBE 中，“闭环（Closing the Loop）”要求教师和专业如何行动？',
    ],
    choices: [
      [
        'นำผลประเมินการบรรลุ CLO/PLO มาวิเคราะห์และปรับแผนการสอนหรือหลักสูตรในรอบถัดไป',
        'ลบคะแนนสอบทิ้งทันทีหลังประกาศเกรด',
        'ใช้สไลด์เดิมโดยไม่ทบทวนตลอด 5 ปี',
        'ไม่เก็บข้อเสนอแนะจากผู้เรียน',
      ],
      [
        'Use CLO/PLO achievement data to refine teaching and curriculum in the next offering',
        'Delete exam results immediately after grading',
        'Reuse unchanged slides for 5 years',
        'Ignore student feedback',
      ],
      ['依据 CLO/PLO 达成数据在下一轮教学中优化教学与课程设计', '公布成绩后即删分数', '五年不改课件', '忽略学生反馈'],
    ],
  },
  {
    topic: ['Affective & Psychomotor', 'Learning Domains', '学习目标领域'],
    prompt: [
      'นอกจากด้านพุทธิพิสัย (Cognitive) แล้ว ผลลัพธ์การเรียนรู้ยังครอบคลุมด้านใดอีก?',
      'Besides the Cognitive domain, which other learning domains are often integrated in OBE?',
      '除了认知领域（Cognitive），OBE 课程成果通常还涵盖哪两个领域？',
    ],
    choices: [
      [
        'ด้านจิตพิสัย (Affective) และทักษะพิสัย (Psychomotor)',
        'ด้านโครงสร้างอาคารและระบบประปา',
        'ด้านการจัดซื้อและการเบิกจ่าย',
        'ด้านโฆษณาเพียงอย่างเดียว',
      ],
      [
        'Affective and Psychomotor domains',
        'Building architecture and plumbing',
        'Purchasing and payroll',
        'Advertising only',
      ],
      ['情感态度领域（Affective）与动作技能领域（Psychomotor）', '建筑结构与给排水', '采购与薪酬', '仅广告宣传'],
    ],
  },
  {
    topic: ['I-R-M Matrix', 'Introduce-Reinforce-Master', '引入-强化-精通矩阵'],
    prompt: [
      'ระดับความลึก Introduce – Reinforce – Master (I-R-M) ในแผนที่หลักสูตรช่วยแสดงสิ่งใด?',
      'What does the Introduce – Reinforce – Master (I-R-M) progression indicate in curriculum mapping?',
      '课程映射中的“引入-强化-精通（I-R-M）”矩阵用于体现什么？',
    ],
    choices: [
      [
        'พัฒนาการความเชี่ยวชาญของนักศึกษาจากปี 1 สู่ปีสุดท้าย',
        'ลำดับห้องพักอาจารย์ในตึก',
        'ประเภทของเครื่องพิมพ์เอกสาร',
        'ลำดับการจ่ายค่าธรรมเนียม',
      ],
      [
        'Progressive competency growth from introductory to mastery levels',
        'Faculty office room numbering',
        'Office printer models',
        'Tuition payment sequence',
      ],
      ['学生能力从入门到精通的阶梯式发展路径', '教师办公室门牌号', '打印机型号', '缴费顺序'],
    ],
  },
  {
    topic: ['Student Workload', 'Credit & Workload', '学分与学习负荷'],
    prompt: [
      'การประเมินภาระงานผู้เรียน (Student Workload) ใน OBE คำนึงถึงเวลาใดบ้าง?',
      'When estimating Student Workload in OBE, what time should be accounted for?',
      '在 OBE 模式下核算学生学习负荷（Student Workload）时应计入哪些时间？',
    ],
    choices: [
      [
        'เวลาเรียนในชั้น เวลาศึกษาค้นคว้าด้วยตนเอง และเวลาทำชิ้นงาน/ประเมินผล',
        'นับเฉพาะเวลาสอบปลายภาค 2 ชั่วโมง',
        'นับเฉพาะเวลาพักกลางวัน',
        'ไม่จำเป็นต้องประเมินภาระงาน',
      ],
      [
        'Contact hours, independent study, project work, and assessment time',
        'Only the 2-hour final exam',
        'Only lunch breaks',
        'Workload need not be estimated',
      ],
      ['课堂学时、自主学习、作业项目及考核准备的全部时间', '仅计算 2 小时期末考', '仅计算午休时间', '无需评估负荷'],
    ],
  },
  {
    topic: ['Peer Review', 'Syllabus Peer Review', '同行评议'],
    prompt: [
      'การทวนสอบแผนการสอนและข้อสอบโดยคณะกรรมการหลักสูตรมีประโยชน์อย่างไร?',
      'What is the value of programme-level peer review of syllabi and exams?',
      '专业委员会对教学大纲与试卷开展同行评议有何价值？',
    ],
    choices: [
      [
        'ยืนยันความสอดคล้องของ CLO การสอน และระดับความยากง่ายของการวัดผล',
        'เพื่อเพิ่มขั้นตอนล่าช้าโดยไม่มีเป้าหมาย',
        'เพื่อคัดลอกข้อสอบเดียวกันทุกวิชา',
        'เพื่อยกเลิกการสอนแบบปฏิบัติ',
      ],
      [
        'Verifies alignment of CLOs, teaching rigor, and assessment standards',
        'Adds pointless administrative delay',
        'Forces identical exams across all subjects',
        'Eliminates practical sessions',
      ],
      ['确保 CLO、教学深度与考核难度保持一致与高标准', '纯粹拖延流程', '强迫所有科目共用同一试卷', '取消实操课'],
    ],
  },
  {
    topic: ['Lifelong Learning', 'Lifelong Learning Skills', '终身学习能力'],
    prompt: [
      'ทักษะการเรียนรู้ตลอดชีวิต (Lifelong Learning) สามารถออกแบบเป็นผลลัพธ์การเรียนรู้ได้อย่างไร?',
      'How can Lifelong Learning skills be fostered in an OBE curriculum?',
      '如何在 OBE 课程体系中有效培养学生的终身学习能力？',
    ],
    choices: [
      [
        'ผ่านโครงงานสืบค้นด้วยตนเอง การสะท้อนคิด (Reflection) และปัญหาปลายเปิด',
        'การให้ท่องจำสไลด์ทั้งหมดโดยห้ามตั้งคำถาม',
        'การห้ามใช้แหล่งข้อมูลภายนอกห้องเรียน',
        'การออกข้อสอบถูก-ผิดเพียงอย่างเดียว',
      ],
      [
        'Self-directed inquiry, reflective journals, and open-ended challenges',
        'Memorizing slides without questions',
        'Banning external learning resources',
        'True/False quizzes only',
      ],
      ['通过自主探究项目、学习反思与开放式问题挑战', '禁止提问并死背课件', '禁止使用课外资源', '仅做是非判断题'],
    ],
  },
  {
    topic: ['Graduate Attributes', 'Graduate Attributes', '毕业生特质'],
    prompt: [
      'Graduate Attributes หรือคุณลักษณะบัณฑิตที่พึงประสงค์ของมหาวิทยาลัยเชื่อมโยงกับ PLO อย่างไร?',
      'How do university Graduate Attributes connect to programme PLOs?',
      '学校层面的“毕业生核心特质（Graduate Attributes）”如何与专业 PLO 衔接？',
    ],
    choices: [
      [
        'PLO ต้องสะท้อนทั้งสมรรถนะเฉพาะสาขาและคุณลักษณะบัณฑิตระดับสถาบัน',
        'แยกขาดจากกันอย่างสิ้นเชิง',
        'ใช้เฉพาะในพิธีรับปริญญา',
        'เป็นเพียงคำขวัญที่ไม่ต้องวัดผล',
      ],
      [
        'PLOs integrate both discipline mastery and institutional graduate attributes',
        'Completely disconnected',
        'Used only at graduation ceremonies',
        'Unmeasured marketing slogans',
      ],
      ['PLO 需同时融合专业核心能力与学校毕业生共同特质', '完全割裂互不关联', '仅用于毕业典礼', '仅作宣传口号不测量'],
    ],
  },
  {
    topic: ['Indirect Evidence', 'Direct vs Indirect Evidence', '直接与间接证据'],
    prompt: [
      'ข้อใดจัดเป็น “หลักฐานทางอ้อม” (Indirect Evidence) ของการบรรลุผลลัพธ์การเรียนรู้?',
      'Which of the following represents "Indirect Evidence" of learning outcome achievement?',
      '以下哪项属于衡量学习成果达成度的“间接证据（Indirect Evidence）”？',
    ],
    choices: [
      [
        'แบบสำรวจความมั่นใจของผู้เรียน ความพึงพอใจศิษย์เก่า และความเห็นผู้ใช้บัณฑิต',
        'คะแนน Rubric ของโครงงานจบการศึกษา',
        'ผลงานการปฏิบัติจริงในห้องทดลอง',
        'ข้อสอบอัตนัยที่ผ่านการตรวจมาตรฐาน',
      ],
      [
        'Student confidence surveys, alumni surveys, and employer perceptions',
        'Capstone project rubric scores',
        'Evaluated lab performance tasks',
        'Standardized essay exam scores',
      ],
      ['学生自信度调查、校友问卷及雇主满意度调研', '毕业设计量规评分', '实验实操评估成绩', '标准化论文考试得分'],
    ],
  },
  {
    topic: ['Direct Evidence', 'Direct Evidence', '直接证据'],
    prompt: [
      'เหตุใดการประเมิน OBE จึงต้องใช้ทั้ง Direct Evidence และ Indirect Evidence ควบคู่กัน?',
      'Why should OBE evaluation combine both Direct and Indirect Evidence?',
      '为什么 OBE 评估需要同时结合直接证据与间接证据？',
    ],
    choices: [
      [
        'Direct ยืนยันความสามารถจริง ส่วน Indirect สะท้อนมุมมองและความต้องการรอบด้าน',
        'เพื่อเพิ่มจำนวนเอกสารโดยไม่วิเคราะห์',
        'เพราะ Direct Evidence เชื่อถือไม่ได้เสมอ',
        'เพื่อหลีกเลี่ยงการตรวจข้อสอบ',
      ],
      [
        'Direct proves actual mastery while Indirect captures stakeholder perceptions',
        'To multiply paperwork without analysis',
        'Because direct evidence is unreliable',
        'To skip grading assignments',
      ],
      ['直接证据验证真实能力掌握，间接证据反映多方体验与需求', '纯粹增加材料数量', '直接证据完全不可靠', '为了免于批改作业'],
    ],
  },
  {
    topic: ['Stakeholder Co-design', 'Industry Advisory', '产教协同共创'],
    prompt: [
      'การเชิญผู้เชี่ยวชาญภาคอุตสาหกรรมร่วมวิพากษ์หลักสูตรช่วยสร้างประโยชน์ใดมากที่สุด?',
      'What is the biggest benefit of inviting industry partners to review curriculum design?',
      '邀请行业专家参与课程评审与共创的最大益处是什么？',
    ],
    choices: [
      [
        'ทำให้ PLO และทักษะในหลักสูตรทันสมัยและตอบโจทย์ตลาดแรงงานจริง',
        'เพื่อลดจำนวนหน่วยกิตวิชาแกนให้เหลือน้อยที่สุด',
        'เพื่อให้ภาคเอกชนมาออกเกรดแทนอาจารย์ทั้งหมด',
        'เพื่อตัดทักษะด้านจริยธรรมออกจากหลักสูตร',
      ],
      [
        'Keeps PLOs and competencies relevant to evolving real-world needs',
        'Minimizes core academic credits arbitrarily',
        'Outsources all grading away from faculty',
        'Removes ethics from curriculum',
      ],
      ['确保专业 PLO 与核心能力紧跟行业前沿与实际人才需求', '随意削减核心学分', '将全部评分外包', '删除职业伦理模块'],
    ],
  },
];

export const demoSampleQuestionsByEvent: Record<string, readonly SampleQuestionPreview[]> = {
  'demo-aunqa-001': buildQuestions('demo-aunqa-001', 'aunqa', AUNQA_SPECS),
  'demo-pdca-002': buildQuestions('demo-pdca-002', 'pdca', PDCA_SPECS),
  'demo-edpex-003': buildQuestions('demo-edpex-003', 'edpex', EDPEX_SPECS_CLEAN),
  'demo-obe-004': buildQuestions('demo-obe-004', 'obe', OBE_SPECS),
};

export const TOTAL_DEMO_QUESTIONS_COUNT = Object.values(demoSampleQuestionsByEvent).reduce(
  (sum, list) => sum + list.length,
  0
);
