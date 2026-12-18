import React, { useState } from 'react';
import {
  BookOpenCheck,
  CalendarClock,
  CalendarDays,
  ClipboardList,
  Crown,
  Swords,
  Users,
} from 'lucide-react';
import { useProgress } from './hooks/useProgress';
import { HeaderProgress } from './components/HeaderProgress';
import { DailyLookupView } from './components/DailyLookupView';
import { DungeonBuildsView } from './components/DungeonBuildsView';
import { MonthlyFlowView } from './components/MonthlyFlowView';
import { VirtueFlowView } from './components/VirtueFlowView';
import { FollowersView } from './components/FollowersView';
import { QuestsView } from './components/QuestsView';
import { PrinciplesView } from './components/PrinciplesView';

type ActiveTab = 'daily' | 'dungeons' | 'virtue' | 'followers' | 'flow' | 'extras';
type ExtrasSubTab = 'quests' | 'principles';

export const App: React.FC = () => {
  // デフォルト初期表示をネタバレ防止の「日別ナビ（1日単独表示）」に設定
  const [activeTab, setActiveTab] = useState<ActiveTab>('daily');
  const [extrasSubTab, setExtrasSubTab] = useState<ExtrasSubTab>('quests');
  const [focusedDungeonId, setFocusedDungeonId] = useState<string | null>(null);

  const {
    progress,
    toggleStep,
    toggleQuest,
    toggleVirtueItem,
    setCurrentDateKey,
    toggleDailyTask,
    completeDayAndAdvance,
    setFollowerRank,
    setVirtueLevel,
    unlockMonth,
    lockMonth,
    exportJson,
    importJson,
    resetAll,
  } = useProgress();

  const navItems: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    {
      id: 'daily',
      label: '日別ピンポイント',
      shortLabel: '日別ナビ',
      icon: <CalendarClock className="h-5 w-5" />,
    },
    {
      id: 'dungeons',
      label: 'ダンジョン編成',
      shortLabel: '編成・弱点',
      icon: <Swords className="h-5 w-5" />,
    },
    {
      id: 'virtue',
      label: '王の資質・選択肢',
      shortLabel: '資質最短',
      icon: <Crown className="h-5 w-5" />,
    },
    {
      id: 'followers',
      label: '支援者 (全14名)',
      shortLabel: '支援者',
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: 'flow',
      label: '月別全体フロー',
      shortLabel: '月別全体',
      icon: <CalendarDays className="h-5 w-5" />,
    },
    {
      id: 'extras',
      label: '依頼・7大鉄則',
      shortLabel: '依頼・鉄則',
      icon: <ClipboardList className="h-5 w-5" />,
    },
  ];

  const handleSwitchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 日別ナビから特定のダンジョン編成詳細ページへ遷移
  const handleOpenDungeonFromDaily = (dungeonId: string) => {
    setFocusedDungeonId(dungeonId);
    setActiveTab('dungeons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ダンジョン編成ページから該当する日別ナビの日付へ遷移
  const handleJumpToDailyDate = (dateKey: string) => {
    setCurrentDateKey(dateKey);
    setActiveTab('daily');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-metaphor-bg pb-24 sm:pb-12">
      {/* ヘッダー＆総合プログレス */}
      <HeaderProgress progress={progress} />

      {/* PC・タブレット向け上部ナビゲーション（6分割） */}
      <nav
        aria-label="メインメニュー"
        className="mx-auto hidden max-w-4xl px-4 pt-4 sm:block sm:px-6"
      >
        <div className="grid grid-cols-6 gap-1.5 rounded-2xl border border-metaphor-border bg-metaphor-panel p-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-1.5 text-xs font-bold transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* メインコンテンツ領域 */}
      <main className="mx-auto max-w-4xl px-4 pt-4 sm:px-6">
        {activeTab === 'daily' && (
          <DailyLookupView
            progress={progress}
            onSelectDate={setCurrentDateKey}
            onToggleTask={toggleDailyTask}
            onCompleteDayAndAdvance={completeDayAndAdvance}
            onOpenDungeonPage={handleOpenDungeonFromDaily}
          />
        )}

        {activeTab === 'dungeons' && (
          <DungeonBuildsView
            progress={progress}
            initialDungeonId={focusedDungeonId}
            onUnlockMonth={unlockMonth}
            onLockMonth={lockMonth}
            onJumpToDailyDate={handleJumpToDailyDate}
          />
        )}

        {activeTab === 'flow' && (
          <MonthlyFlowView
            progress={progress}
            onToggleStep={toggleStep}
            onUnlockMonth={unlockMonth}
            onLockMonth={lockMonth}
          />
        )}

        {activeTab === 'virtue' && (
          <VirtueFlowView
            progress={progress}
            onSetVirtue={setVirtueLevel}
            onToggleVirtueItem={toggleVirtueItem}
          />
        )}

        {activeTab === 'followers' && (
          <FollowersView progress={progress} onSetRank={setFollowerRank} />
        )}

        {activeTab === 'extras' && (
          <div className="space-y-4">
            {/* 依頼リスト / 7大鉄則＆バックアップ サブ切り替えバー */}
            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-metaphor-border bg-metaphor-panel p-1.5">
              <button
                type="button"
                onClick={() => setExtrasSubTab('quests')}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-bold transition sm:text-sm ${
                  extrasSubTab === 'quests'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <ClipboardList className="h-4 w-4 shrink-0" />
                <span>依頼・課題リスト</span>
              </button>
              <button
                type="button"
                onClick={() => setExtrasSubTab('principles')}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-bold transition sm:text-sm ${
                  extrasSubTab === 'principles'
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <BookOpenCheck className="h-4 w-4 shrink-0" />
                <span>7大鉄則・バックアップ</span>
              </button>
            </div>

            {extrasSubTab === 'quests' ? (
              <QuestsView
                progress={progress}
                onToggleQuest={toggleQuest}
                onUnlockMonth={unlockMonth}
              />
            ) : (
              <PrinciplesView
                progress={progress}
                onSetVirtue={setVirtueLevel}
                onExportJson={exportJson}
                onImportJson={importJson}
                onResetAll={resetAll}
              />
            )}
          </div>
        )}
      </main>

      {/* スマートフォン向け下部固定ボトムナビゲーション（6分割コンパクト） */}
      <nav
        aria-label="モバイルメニュー"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-metaphor-border bg-slate-950/95 px-1 py-1.5 backdrop-blur sm:hidden"
      >
        <div className="grid grid-cols-6 gap-0.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-xl py-1.5 px-0.5 text-[10px] font-medium transition ${
                  active
                    ? 'bg-amber-500/15 text-amber-400 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span className="mt-0.5 max-w-full truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default App;
