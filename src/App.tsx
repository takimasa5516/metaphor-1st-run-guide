import React, { useState } from 'react';
import { BookOpenCheck, CalendarDays, ClipboardList, Crown, Users } from 'lucide-react';
import { useProgress } from './hooks/useProgress';
import { HeaderProgress } from './components/HeaderProgress';
import { MonthlyFlowView } from './components/MonthlyFlowView';
import { VirtueFlowView } from './components/VirtueFlowView';
import { FollowersView } from './components/FollowersView';
import { QuestsView } from './components/QuestsView';
import { PrinciplesView } from './components/PrinciplesView';

type ActiveTab = 'flow' | 'virtue' | 'followers' | 'quests' | 'principles';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('flow');
  const {
    progress,
    toggleStep,
    toggleQuest,
    toggleVirtueItem,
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
      id: 'flow',
      label: '月別最適フロー',
      shortLabel: '月別フロー',
      icon: <CalendarDays className="h-5 w-5" />,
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
      shortLabel: '支援者(14)',
      icon: <Users className="h-5 w-5" />,
    },
    {
      id: 'quests',
      label: '依頼・課題リスト',
      shortLabel: '依頼・課題',
      icon: <ClipboardList className="h-5 w-5" />,
    },
    {
      id: 'principles',
      label: '7大鉄則・保存',
      shortLabel: '鉄則・保存',
      icon: <BookOpenCheck className="h-5 w-5" />,
    },
  ];

  const handleSwitchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-metaphor-bg pb-24 sm:pb-12">
      {/* ヘッダー＆総合プログレス */}
      <HeaderProgress progress={progress} />

      {/* PC・タブレット向け上部ナビゲーション */}
      <nav
        aria-label="メインメニュー"
        className="mx-auto hidden max-w-4xl px-4 pt-4 sm:block sm:px-6"
      >
        <div className="grid grid-cols-5 gap-1.5 rounded-2xl border border-metaphor-border bg-metaphor-panel p-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs lg:text-sm font-bold transition ${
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

        {activeTab === 'quests' && (
          <QuestsView
            progress={progress}
            onToggleQuest={toggleQuest}
            onUnlockMonth={unlockMonth}
          />
        )}

        {activeTab === 'principles' && (
          <PrinciplesView
            progress={progress}
            onSetVirtue={setVirtueLevel}
            onExportJson={exportJson}
            onImportJson={importJson}
            onResetAll={resetAll}
          />
        )}
      </main>

      {/* スマートフォン向け下部固定ボトムナビゲーション（5分割） */}
      <nav
        aria-label="モバイルメニュー"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-metaphor-border bg-slate-950/95 px-1.5 py-1.5 backdrop-blur sm:hidden"
      >
        <div className="grid grid-cols-5 gap-0.5">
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
