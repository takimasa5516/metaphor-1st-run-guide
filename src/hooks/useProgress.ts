import { useState, useEffect, useCallback } from 'react';
import { MonthKey, UserProgressState, VirtueKey } from '../types';
import { FOLLOWERS_DATA } from '../data/followersData';
import { DAILY_SCHEDULE_MAP } from '../data/daily';

const STORAGE_KEY = 'metaphor_1st_run_guide_v1';

// 初期状態の生成関数
function createInitialState(): UserProgressState {
  const initialRanks: Record<string, number> = {};
  for (const f of FOLLOWERS_DATA) {
    initialRanks[f.id] = 0;
  }

  return {
    checkedStepIds: [],
    checkedQuestIds: [],
    checkedVirtueItemIds: [],
    checkedDailyTaskIds: [],
    checkedGrowthPrereqIds: [],
    completedDateKeys: [],
    currentDateKey: '6-2',
    followerRanks: initialRanks,
    virtueLevels: {
      勇気: 1,
      見識: 1,
      包容力: 1,
      説得力: 1,
      想像力: 1,
    },
    unlockedMonths: ['6月'],
  };
}

/**
 * ユーザーの攻略進捗を localStorage に自動保存・復元するカスタムフック
 */
export function useProgress() {
  const [progress, setProgress] = useState<UserProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return createInitialState();
      const parsed = JSON.parse(saved) as Partial<UserProgressState>;
      const base = createInitialState();
      const validDateKey =
        typeof parsed.currentDateKey === 'string' && DAILY_SCHEDULE_MAP[parsed.currentDateKey]
          ? parsed.currentDateKey
          : base.currentDateKey;

      return {
        checkedStepIds: Array.isArray(parsed.checkedStepIds) ? parsed.checkedStepIds : base.checkedStepIds,
        checkedQuestIds: Array.isArray(parsed.checkedQuestIds) ? parsed.checkedQuestIds : base.checkedQuestIds,
        checkedVirtueItemIds: Array.isArray(parsed.checkedVirtueItemIds)
          ? parsed.checkedVirtueItemIds
          : base.checkedVirtueItemIds,
        checkedDailyTaskIds: Array.isArray(parsed.checkedDailyTaskIds)
          ? parsed.checkedDailyTaskIds
          : base.checkedDailyTaskIds,
        checkedGrowthPrereqIds: Array.isArray(parsed.checkedGrowthPrereqIds)
          ? parsed.checkedGrowthPrereqIds
          : base.checkedGrowthPrereqIds,
        completedDateKeys: Array.isArray(parsed.completedDateKeys)
          ? parsed.completedDateKeys
          : base.completedDateKeys,
        currentDateKey: validDateKey,
        followerRanks: { ...base.followerRanks, ...(parsed.followerRanks ?? {}) },
        virtueLevels: { ...base.virtueLevels, ...(parsed.virtueLevels ?? {}) },
        unlockedMonths: Array.isArray(parsed.unlockedMonths) && parsed.unlockedMonths.length > 0
          ? parsed.unlockedMonths
          : base.unlockedMonths,
      };
    } catch {
      return createInitialState();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // プライベートブラウズ等でストレージ書き込み不可の場合もエラー停止させない
    }
  }, [progress]);

  // フロー項目のチェック切り替え
  const toggleStep = useCallback((stepId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedStepIds.includes(stepId);
      return {
        ...prev,
        checkedStepIds: exists
          ? prev.checkedStepIds.filter((id) => id !== stepId)
          : [...prev.checkedStepIds, stepId],
      };
    });
  }, []);

  // 依頼項目のチェック切り替え
  const toggleQuest = useCallback((questId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedQuestIds.includes(questId);
      return {
        ...prev,
        checkedQuestIds: exists
          ? prev.checkedQuestIds.filter((id) => id !== questId)
          : [...prev.checkedQuestIds, questId],
      };
    });
  }, []);

  // 資質ガイド項目（読書・討論・マイルストーン）のチェック切り替え
  const toggleVirtueItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedVirtueItemIds.includes(itemId);
      return {
        ...prev,
        checkedVirtueItemIds: exists
          ? prev.checkedVirtueItemIds.filter((id) => id !== itemId)
          : [...prev.checkedVirtueItemIds, itemId],
      };
    });
  }, []);

  // 日別ナビ：現在の日付（しおり）をセット
  const setCurrentDateKey = useCallback((dateKey: string) => {
    if (!DAILY_SCHEDULE_MAP[dateKey]) return;
    setProgress((prev) => ({
      ...prev,
      currentDateKey: dateKey,
    }));
  }, []);

  // 日別ナビ：個別タスクのチェック切り替え
  const toggleDailyTask = useCallback((taskId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedDailyTaskIds.includes(taskId);
      return {
        ...prev,
        checkedDailyTaskIds: exists
          ? prev.checkedDailyTaskIds.filter((id) => id !== taskId)
          : [...prev.checkedDailyTaskIds, taskId],
      };
    });
  }, []);

  // キャラ別育成：前提アーキタイプ条件のチェック切り替え
  const toggleGrowthPrereq = useCallback((prereqId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedGrowthPrereqIds.includes(prereqId);
      return {
        ...prev,
        checkedGrowthPrereqIds: exists
          ? prev.checkedGrowthPrereqIds.filter((id) => id !== prereqId)
          : [...prev.checkedGrowthPrereqIds, prereqId],
      };
    });
  }, []);

  // 日別ナビ：指定した1日の全タスクを完了にして、任意で翌日へ進める
  const completeDayAndAdvance = useCallback((dateKey: string, nextDateKey?: string | null) => {
    const entry = DAILY_SCHEDULE_MAP[dateKey];
    if (!entry) return;
    const taskIds = entry.tasks.map((t) => t.id);

    setProgress((prev) => {
      const mergedTasks = Array.from(new Set([...prev.checkedDailyTaskIds, ...taskIds]));
      const mergedDates = prev.completedDateKeys.includes(dateKey)
        ? prev.completedDateKeys
        : [...prev.completedDateKeys, dateKey];

      return {
        ...prev,
        checkedDailyTaskIds: mergedTasks,
        completedDateKeys: mergedDates,
        currentDateKey: nextDateKey && DAILY_SCHEDULE_MAP[nextDateKey] ? nextDateKey : prev.currentDateKey,
      };
    });
  }, []);

  // 支援者ランクの更新（0〜8）
  const setFollowerRank = useCallback((followerId: string, rank: number) => {
    const clamped = Math.max(0, Math.min(8, rank));
    setProgress((prev) => ({
      ...prev,
      followerRanks: {
        ...prev.followerRanks,
        [followerId]: clamped,
      },
    }));
  }, []);

  // 王の資質レベルの更新（1〜5）
  const setVirtueLevel = useCallback((virtue: VirtueKey, level: number) => {
    const clamped = Math.max(1, Math.min(5, level));
    setProgress((prev) => ({
      ...prev,
      virtueLevels: {
        ...prev.virtueLevels,
        [virtue]: clamped,
      },
    }));
  }, []);

  // 未到達月のネタバレ防止ロック解除
  const unlockMonth = useCallback((month: MonthKey) => {
    setProgress((prev) => {
      if (prev.unlockedMonths.includes(month)) return prev;
      return {
        ...prev,
        unlockedMonths: [...prev.unlockedMonths, month],
      };
    });
  }, []);

  // 未到達月を再度ロックする
  const lockMonth = useCallback((month: MonthKey) => {
    if (month === '6月') return;
    setProgress((prev) => ({
      ...prev,
      unlockedMonths: prev.unlockedMonths.filter((m) => m !== month),
    }));
  }, []);

  // バックアップJSON文字列の書き出し
  const exportJson = useCallback(() => {
    return JSON.stringify(progress, null, 2);
  }, [progress]);

  // バックアップJSON文字列からの復元
  const importJson = useCallback((raw: string): boolean => {
    try {
      const parsed = JSON.parse(raw) as Partial<UserProgressState>;
      if (!parsed || typeof parsed !== 'object') return false;
      const base = createInitialState();
      const validDateKey =
        typeof parsed.currentDateKey === 'string' && DAILY_SCHEDULE_MAP[parsed.currentDateKey]
          ? parsed.currentDateKey
          : base.currentDateKey;

      setProgress({
        checkedStepIds: Array.isArray(parsed.checkedStepIds) ? parsed.checkedStepIds : base.checkedStepIds,
        checkedQuestIds: Array.isArray(parsed.checkedQuestIds) ? parsed.checkedQuestIds : base.checkedQuestIds,
        checkedVirtueItemIds: Array.isArray(parsed.checkedVirtueItemIds)
          ? parsed.checkedVirtueItemIds
          : base.checkedVirtueItemIds,
        checkedDailyTaskIds: Array.isArray(parsed.checkedDailyTaskIds)
          ? parsed.checkedDailyTaskIds
          : base.checkedDailyTaskIds,
        checkedGrowthPrereqIds: Array.isArray(parsed.checkedGrowthPrereqIds)
          ? parsed.checkedGrowthPrereqIds
          : base.checkedGrowthPrereqIds,
        completedDateKeys: Array.isArray(parsed.completedDateKeys)
          ? parsed.completedDateKeys
          : base.completedDateKeys,
        currentDateKey: validDateKey,
        followerRanks: { ...base.followerRanks, ...(parsed.followerRanks ?? {}) },
        virtueLevels: { ...base.virtueLevels, ...(parsed.virtueLevels ?? {}) },
        unlockedMonths: Array.isArray(parsed.unlockedMonths) && parsed.unlockedMonths.length > 0
          ? parsed.unlockedMonths
          : base.unlockedMonths,
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  // 全進捗の初期化
  const resetAll = useCallback(() => {
    setProgress(createInitialState());
  }, []);

  return {
    progress,
    toggleStep,
    toggleQuest,
    toggleVirtueItem,
    setCurrentDateKey,
    toggleDailyTask,
    toggleGrowthPrereq,
    completeDayAndAdvance,
    setFollowerRank,
    setVirtueLevel,
    unlockMonth,
    lockMonth,
    exportJson,
    importJson,
    resetAll,
  };
}
