import React from 'react';
import {
  AlertTriangle,
  Calendar,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ShieldAlert,
  Sparkles,
  Swords,
} from 'lucide-react';
import { DungeonBuildGuide } from '../types';

interface DungeonCardProps {
  dungeon: DungeonBuildGuide;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onJumpToDate?: (dateKey: string) => void;
}

// ダンジョン種別のバッジ配色
function getCategoryStyle(cat: DungeonBuildGuide['category']) {
  switch (cat) {
    case 'メインダンジョン':
      return 'bg-blue-950/80 text-blue-200 border-blue-500/40';
    case '賞金首':
      return 'bg-orange-950/80 text-orange-200 border-orange-500/40';
    case '重要ボス・試練':
      return 'bg-rose-950/80 text-rose-200 border-rose-500/40';
    default:
      return 'bg-teal-950/80 text-teal-200 border-teal-500/40';
  }
}

/**
 * 1ダンジョン分の弱点・禁忌・推奨アーキタイプ＆おすすめスキル構成を描画するカード
 */
export const DungeonCard: React.FC<DungeonCardProps> = ({
  dungeon,
  isExpanded = true,
  onToggleExpand,
  onJumpToDate,
}) => {
  const catStyle = getCategoryStyle(dungeon.category);

  return (
    <article className="overflow-hidden rounded-2xl border border-metaphor-border bg-metaphor-panel shadow-md">
      {/* カードヘッダー（折りたたみトグル対応） */}
      <div
        onClick={onToggleExpand}
        role={onToggleExpand ? 'button' : undefined}
        tabIndex={onToggleExpand ? 0 : undefined}
        onKeyDown={(e) => {
          if (onToggleExpand && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onToggleExpand();
          }
        }}
        className={`flex items-start justify-between gap-3 bg-slate-900/90 p-4 ${
          onToggleExpand ? 'cursor-pointer transition hover:bg-slate-800/80' : ''
        }`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-300">
              {dungeon.dateLabel}
            </span>
            <span className={`rounded border px-2 py-0.5 text-[11px] font-bold ${catStyle}`}>
              {dungeon.category}
            </span>
            <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
              目安 {dungeon.recommendedLevel}
            </span>
          </div>

          <h3 className="mt-1.5 flex items-center gap-2 text-base font-bold text-white sm:text-lg">
            <Swords className="h-4 w-4 shrink-0 text-amber-400" />
            <span>{dungeon.name}</span>
          </h3>
          <p className="mt-0.5 text-xs text-slate-300">{dungeon.questOrContext}</p>

          {/* 折りたたみ時でも一目でわかるボス弱点ミニサマリー */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-400">ボス弱点：</span>
            {dungeon.bossWeaknesses.map((w, idx) => (
              <span
                key={idx}
                className="rounded-md border border-amber-500/40 bg-amber-950/60 px-2 py-0.5 text-[11px] font-bold text-amber-200"
              >
                {w}
              </span>
            ))}
          </div>
        </div>

        {onToggleExpand && (
          <div className="mt-1 shrink-0 text-slate-400">
            {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
          </div>
        )}
      </div>

      {/* 詳細ボディ */}
      {isExpanded && (
        <div className="space-y-4 border-t border-slate-800 p-4">
          {/* 弱点＆耐性・禁忌アラートパネル */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
              <div className="text-[11px] font-bold text-teal-300">道中エネミーの主な弱点</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {dungeon.mobWeaknesses.map((mw, i) => (
                  <span
                    key={i}
                    className="rounded bg-teal-950/80 border border-teal-500/30 px-2 py-0.5 text-xs font-semibold text-teal-200"
                  >
                    {mw}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-rose-500/35 bg-rose-950/30 p-3">
              <div className="flex items-center gap-1 text-[11px] font-bold text-rose-300">
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                耐性・反射・禁忌ギミック注意
              </div>
              <p className="mt-1 text-xs leading-relaxed text-rose-100">
                {dungeon.resistancesOrTaboos}
              </p>
            </div>
          </div>

          {/* 推奨アーキタイプ＆おすすめスキル構成（4枠） */}
          <div>
            <h4 className="mb-2.5 flex items-center gap-1.5 text-xs font-bold text-amber-300 sm:text-sm">
              <Sparkles className="h-4 w-4 shrink-0" />
              おすすめアーキタイプ・継承スキル構成（進行時点の解禁職準拠）
            </h4>

            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
              {dungeon.recommendedParty.map((slot, sIdx) => (
                <div
                  key={sIdx}
                  className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-metaphor-card p-3.5"
                >
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400">{slot.role}</div>
                    <div className="mt-0.5 text-sm font-extrabold text-amber-300">
                      {slot.archetype}
                    </div>

                    {/* 推奨スキル・ジンテーゼタグ */}
                    <div className="mt-2 flex flex-wrap gap-1">
                      {slot.recommendedSkills.map((sk, kIdx) => (
                        <span
                          key={kIdx}
                          className="rounded-md border border-purple-500/35 bg-purple-950/60 px-2 py-0.5 text-[11px] font-medium text-purple-100"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="mt-2.5 border-t border-slate-800 pt-2 text-xs leading-relaxed text-slate-300">
                    {slot.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 立ち回り・ジンテーゼ・回収物の鉄則 */}
          <div className="rounded-xl border border-amber-500/25 bg-amber-950/20 p-3.5">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-amber-300">
              <Lightbulb className="h-4 w-4 shrink-0" />
              攻略の鉄則・同時回収チェック
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-200">
              {dungeon.keySynergiesAndTips.map((tip, tIdx) => (
                <li key={tIdx} className="flex items-start gap-1.5">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 日別ナビへのジャンプボタン（一覧ページから呼ばれた場合のみ表示） */}
          {onJumpToDate && dungeon.relatedDateKeys.length > 0 && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => onJumpToDate(dungeon.relatedDateKeys[0])}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-bold text-amber-300 transition hover:bg-slate-700"
              >
                <Calendar className="h-3.5 w-3.5" />
                この攻略日（{dungeon.relatedDateKeys[0].replace('-', '/')}）を日別ナビで開く ▶
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  );
};
