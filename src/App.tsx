import React, { useState } from 'react';
import { CalendarDays, ClipboardList, Crown, Users } from 'lucide-react';
import { useProgress } from './hooks/useProgress';
import { HeaderProgress } from './components/HeaderProgress';
import { MonthlyFlowView } from './components/MonthlyFlowView';
import { FollowersView } from './components/FollowersView';
import { QuestsView } from './components/QuestsView';
import { PrinciplesView } from './components/PrinciplesView';

type ActiveTab = 'flow' | 'followers' | 'quests' | 'principles';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('flow');
  const {
    progress,
    toggleStep,
    toggleQuest,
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
      label: '資質記録・7大鉄則',
      shortLabel: '資質・鉄則',
      icon: <Crown className="h-5 w-5" />,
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
        <div className="grid grid-cols-4 gap-2 rounded-2xl border border-metaphor-border bg-metaphor-panel p-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-sm font-bold transition ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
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

      {/* スマートフォン向け下部固定ボトムナビゲーション */}
      <nav
        aria-label="モバイルメニュー"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-metaphor-border bg-slate-950/95 px-2 py-1.5 backdrop-blur sm:hidden"
      >
        <div className="grid grid-cols-4 gap-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`flex flex-col items-center justify-center rounded-xl py-1.5 text-[11px] font-medium transition ${
                  active
                    ? 'bg-amber-500/15 text-amber-400 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {item.icon}
                <span className="mt-0.5 truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default App;
