// 月タブの識別子
export type MonthKey = '6月' | '7月' | '8月' | '9月' | '10月';

// 王の資質（5種）
export type VirtueKey = '勇気' | '見識' | '包容力' | '説得力' | '想像力';

// 行動ステップのカテゴリ
export type StepCategory =
  | 'deadline'    // 作戦期限・重要節目
  | 'main'        // メインダンジョン・進行
  | 'expedition'  // サブダンジョンまとめ遠征
  | 'follower'    // 支援者ランク上げ・解禁
  | 'virtue'      // 王の資質上げ・街行動
  | 'quest'       // 時限依頼・重要サブクエ
  | 'caution';    // セーブ推奨・分岐注意

// 時間帯区分
export type TimeSlot =
  | '自動/終日'
  | '昼'
  | '夜'
  | '鎧戦車(昼)'
  | '鎧戦車(夜)'
  | '時間経過なし';

// 月別フロー内の個別チェック項目
export interface FlowStep {
  id: string;
  dateRange: string;
  timeSlot: TimeSlot;
  category: StepCategory;
  title: string;
  description: string;
  tips?: string;
  virtueGain?: VirtueKey[];
  isMissable?: boolean; // 時限・取り逃し厳禁フラグ
}

// 月内のフェーズ区分（先読みネタバレ防止の段階展開に対応）
export interface MonthPhase {
  id: string;
  period: string;
  phaseTitle: string;
  summary: string;
  steps: FlowStep[];
}

// 月全体のガイドデータ
export interface MonthGuide {
  month: MonthKey;
  subtitle: string;
  deadlineNote: string;
  virtueTargets: Partial<Record<VirtueKey, number>>;
  priorityRules: string[];
  phases: MonthPhase[];
}

// 支援者（全14名）の秘匿ガイドデータ
export interface FollowerGuide {
  id: string;
  codeName: string;          // ネタバレなし呼称
  lineage: string;           // アーキタイプ系統名（役割表記）
  unlockTiming: string;      // 解禁時期・条件
  timeAndPlace: string;      // 主な発生時間帯・居場所の目安
  runnerOnlyRanks: string;   // 鎧戦車（移動中）限定ランク
  virtueLocks: string[];     // 必要な王の資質ロック
  priorityStar: 1 | 2 | 3;   // 優先度（3が最優先）
  keyBenefit: string;        // 1周目攻略で重要な恩恵
}

// 依頼・賞金首・探求課題データ
export interface QuestGuide {
  id: string;
  month: MonthKey;
  type: '通常依頼' | '賞金首' | '探求課題';
  title: string;             // ネタバレ配慮した依頼概要
  locationHint: string;      // 受注場所ヒント
  deadline: string;          // 期限（時限の場合は強調）
  isTimeLimited: boolean;
  rewardVirtue?: VirtueKey;
  note: string;
}

// 王の資質：時系列最短ロック解除マイルストーン
export interface VirtueMilestone {
  id: string;
  stageLabel: string;
  earliestDate: string;
  targetGoals: { virtue: VirtueKey; level: number; unlockFor: string }[];
  fastestSteps: {
    action: string;
    timing: string;
    virtue: VirtueKey;
    gainNote: string;
    bestChoice?: string;
  }[];
}

// 鎧戦車の読書（全7冊）データ
export interface BookGuide {
  id: string;
  title: string;
  availableFrom: string;
  howToGet: string;
  isMissable: boolean;
  virtue: VirtueKey;
  totalGainNote: string;
  choices: {
    session: string;
    bestAnswer: string;
  }[];
}

// 演説台の討論（全8戦）データ
export interface DebateGuide {
  id: string;
  regionLabel: string;
  opponentHint: string;
  availableDates: string;
  timeSlot: string;
  bestChoice: string;
  virtueGains: VirtueKey[];
  rewardNote: string;
}

// 街・鎧戦車での継続資質スポット＆仲間交流データ
export interface VirtueSpotGuide {
  id: string;
  category: '街の手伝い・住民' | '鎧戦車・仲間交流';
  title: string;
  availableFrom: string;
  timeSlot: string;
  virtue: VirtueKey;
  gainNote: string;
  bestChoices?: string[];
  note: string;
}

// 日別ナビ（1日単位表示）の個別アクション項目
export interface DailyTaskItem {
  id: string;
  slot: '自動/物語' | '日課・準備(消費なし)' | '昼' | '夜';
  text: string;
  choiceNote?: string;   // 選択肢がある場合の最適解
  subNotes?: string[];   // 買い物リスト・黄金蟲の場所・ボス弱点ヒントなど
  isImportant?: boolean; // 時限・バッドエンド分岐・ランク解放などの重要強調
}

// 1日分のスケジュールデータ（GameWithチャート準拠・ネタバレ秘匿版）
export interface DailyScheduleEntry {
  dateKey: string;       // 例: "6-13"
  month: MonthKey;
  day: number;
  dayType: '自由行動' | 'ストーリー進行' | 'ダンジョン攻略' | '作戦決行・重要日';
  isWaterDay?: boolean;  // 5の倍数の日（お手洗いで運+1）
  isSaleDay?: boolean;   // 特売日メモ
  summaryBadge: string;  // 日付選択後にのみ見えるその日の概要ラベル
  tasks: DailyTaskItem[];
}

// ダンジョン別の推奨アーキタイプ枠（1枠分）
export interface RecommendedArchetypeSlot {
  role: string;           // 例: "主人公（MP供給＆氷魔法）" / "物理アタッカー枠"
  archetype: string;      // その日時点で解禁済みのアーキタイプ名
  recommendedSkills: string[]; // おすすめ習得・継承スキルやジンテーゼ
  reason: string;         // 採用理由・立ち回り
}

// ダンジョン攻略・おすすめ編成データ（ネタバレ配慮表記）
export interface DungeonBuildGuide {
  id: string;
  month: MonthKey;
  relatedDateKeys: string[]; // 日別ナビの対応日付キー（例: ["6-15"]）
  dateLabel: string;         // 例: "6/15（依頼遠征）"
  category: 'メインダンジョン' | '賞金首' | '依頼ダンジョン' | '重要ボス・試練';
  name: string;              // ネタバレ配慮したダンジョン呼称
  questOrContext: string;    // 関連する依頼や作戦概要
  recommendedLevel: string;  // 推奨Lv目安
  mobWeaknesses: string[];   // 道中雑魚の主な弱点
  bossWeaknesses: string[];  // ボスの弱点
  resistancesOrTaboos: string; // 耐性・反射・禁忌行動（杖職NGなど）
  recommendedParty: RecommendedArchetypeSlot[];
  keySynergiesAndTips: string[]; // 有効なジンテーゼ・事前準備・立ち回り鉄則
}

// パーティキャラ別育成：専用最上位（ロイヤル枠）前提チェック項目
export interface CharacterPrereqNode {
  id: string;
  tierLabel: '基礎' | '上位' | '最上位' | '支援者';
  requirement: string;       // 例: "サムライ RANK 20"
  subCondition: string;      // 例: "前提: ソードマスターR20 ＋ ジェネラルR10（青年剣士R7解禁）"
  isTrap?: boolean;          // 見落としやすい他系統前提フラグ
}

// パーティキャラ別育成：時期別ステップ（加入〜終盤）
export interface CharacterGrowthStage {
  period: string;            // 例: "6月（序盤）" / "7月〜8月中旬（中盤）"
  goalArchetypes: string;    // 例: "ファイター R20 ➔ ソードマスター ／ コマンダー R10〜"
  keySkillsToGrab: string[]; // この時期に回収して継承したい重要スキル
  guidance: string;          // 無駄のない育成手順とMAG/光葉節約のコツ
}

// パーティキャラ（全7名）のネタバレ秘匿・最適育成フローデータ
export interface CharacterGrowthGuide {
  id: string;
  joinMonth: MonthKey;       // 未到達月の先読み防止ロック判定に使用
  joinTimingLabel: string;   // 例: "初期加入（6/6覚醒）" / "7/4加入"
  codeName: string;          // ネタバレ秘匿呼称（例: "第4の仲間（小柄な武人）"）
  followerId?: string;       // 連動する支援者ID（主人公は undefined）
  combatRole: string;        // パーティ内の最適ロール
  statTendency: string;      // ステータス傾向 / 主人公はステ振り指針
  nativeLineage: string;     // 初期習得系統
  royalGoalTitle: string;    // 最終目標クラス（ネタバレ配慮表記）
  royalUnlockSummary: string;// 9/24以降の最終クラス覚醒条件まとめ
  investmentPriority: '最優先（前提多・光葉集中推奨）' | '高（2〜3系統並行）' | '標準（2系統直進・自由枠）';
  trapWarning?: string;      // 1周目で陥りやすい育成ミス警告
  royalPrerequisites: CharacterPrereqNode[]; // 逆算チェックリスト
  growthStages: CharacterGrowthStage[];      // 時系列育成フロー
  finalInheritedSkills: string[];            // 最終盤おすすめ継承スキル4枠例
  recommendedGearNote: string;               // 相性の良い装備・アクセサリ指針
}

// 探求課題（全7章）や共通必須枠の「誰に担当させるのが一番無駄がないか」分担データ
export interface SharedTaskAssignment {
  id: string;
  chapterLabel: string;
  taskRequirement: string;
  bestAssignee: string;
  timingTarget: string;
  reason: string;
}

// ローカルストレージ保存用のユーザー進行状態
export interface UserProgressState {
  checkedStepIds: string[];
  checkedQuestIds: string[];
  checkedVirtueItemIds: string[]; // 読書・討論・資質マイルストーン完了チェック用
  checkedDailyTaskIds: string[];  // 日別ナビの各タスク完了チェック用
  checkedGrowthPrereqIds: string[]; // キャラ別育成・専用最上位の前提アーキタイプ達成チェック用
  completedDateKeys: string[];    // 日別ナビで「その日完了」にした日付キー
  currentDateKey: string;         // 日別ナビで現在セット中の日付（例: "6-2"）
  followerRanks: Record<string, number>; // 0〜8
  virtueLevels: Record<VirtueKey, number>; // 1〜5
  unlockedMonths: MonthKey[]; // ネタバレ防止ロック解除済みの月
}
