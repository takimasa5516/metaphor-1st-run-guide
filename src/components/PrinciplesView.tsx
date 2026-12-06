import React, { useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Copy,
  Crown,
  RotateCcw,
  Upload,
  Check,
} from 'lucide-react';
import { GOLDEN_RULES, MISSABLE_POINTS } from '../data/principlesData';
import { UserProgressState, VirtueKey } from '../types';

interface PrinciplesViewProps {
  progress: UserProgressState;
  onSetVirtue: (virtue: VirtueKey, level: number) => void;
  onExportJson: () => string;
  onImportJson: (raw: string) => boolean;
  onResetAll: () => void;
}

const VIRTUES: { key: VirtueKey; desc: string }[] = [
  { key: '勇気', desc: '賞金首討伐・高所挑戦・闘技場・特定依頼で上昇' },
  { key: '見識', desc: 'ベンチでの街観察・情報精査・絶景収集・読書で上昇' },
  { key: '包容力', desc: '住民の悩み傾聴・料理交流・読書・手伝い依頼で上昇' },
  { key: '説得力', desc: '演説台での討論（7月以降）・仲間との対話・読書で上昇' },
  { key: '想像力', desc: '書斎の探求課題報告（時間消費なし）・語り部・読書で上昇' },
];

/**
 * 王の資質5種トラッカー ＆ 1周目フルコンプ7大鉄則 ＆ データ管理画面
 */
export const PrinciplesView: React.FC<PrinciplesViewProps> = ({
  progress,
  onSetVirtue,
  onExportJson,
  onImportJson,
  onResetAll,
}) => {
  const [copied, setCopied] = useState(false);
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleCopyBackup = async () => {
    try {
      await navigator.clipboard.writeText(onExportJson());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // クリップボードAPI非対応時はテキスト欄に表示
      setImportText(onExportJson());
    }
  };

  const handleImport = () => {
    const ok = onImportJson(importText);
    setImportStatus(ok ? 'ok' : 'err');
    if (ok) setImportText('');
    setTimeout(() => setImportStatus('idle'), 3000);
  };

  return (
    <div className="space-y-5">
      {/* 王の資質 5種トラッカー */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-amber-400" />
          <h2 className="text-base font-bold text-white sm:text-lg">
            王の資質（全5種）現在ランク記録
          </h2>
        </div>
        <p className="mt-1 text-xs text-slate-300 sm:text-sm">
          ゲーム内の現在の資質ランク（Lv1〜Lv5）をタップして記録しておくと、「月別フロー」タブの各月目標ラインと自動比較されます。
        </p>

        <div className="mt-3 space-y-2.5">
          {VIRTUES.map(({ key, desc }) => {
            const currentLv = progress.virtueLevels[key] ?? 1;
            return (
              <div
                key={key}
                className="rounded-xl border border-slate-800 bg-metaphor-card p-3 sm:flex sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{key}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-xs font-bold ${
                        currentLv === 5
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      Lv.{currentLv} {currentLv === 5 ? '(MAX)' : ''}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-400">{desc}</p>
                </div>

                {/* Lv 1〜5 選択ボタン */}
                <div className="mt-2.5 grid grid-cols-5 gap-1.5 sm:mt-0 sm:w-56 shrink-0">
                  {[1, 2, 3, 4, 5].map((lv) => {
                    const active = currentLv === lv;
                    const filled = lv <= currentLv;
                    return (
                      <button
                        key={lv}
                        type="button"
                        onClick={() => onSetVirtue(key, lv)}
                        className={`h-9 rounded-lg border text-xs font-bold transition ${
                          active
                            ? 'border-amber-400 bg-amber-500 text-slate-950 shadow'
                            : filled
                            ? 'border-amber-500/40 bg-amber-950/50 text-amber-200'
                            : 'border-slate-700 bg-slate-900 text-slate-400 hover:bg-slate-800'
                        }`}
                      >
                        {lv}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 1周目フルコンプの7大鉄則 */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-teal-400" />
          <h2 className="text-base font-bold text-white sm:text-lg">
            1周目フルコンプ達成の「7大鉄則」
          </h2>
        </div>
        <div className="mt-3 space-y-3">
          {GOLDEN_RULES.map((rule) => (
            <div
              key={rule.id}
              className="rounded-xl border border-slate-800 bg-metaphor-card p-3.5 sm:p-4"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-teal-500/20 px-2 py-0.5 text-xs font-bold text-teal-300">
                  {rule.badge}
                </span>
                <h3 className="text-sm font-bold text-white sm:text-base">{rule.title}</h3>
              </div>
              <p className="mt-1.5 text-xs font-medium leading-relaxed text-amber-200/90 sm:text-sm">
                {rule.summary}
              </p>
              <ul className="mt-2 space-y-1 text-xs leading-relaxed text-slate-300">
                {rule.details.map((d, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-teal-400">•</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 取り返しのつかない要素まとめ */}
      <section className="rounded-2xl border border-rose-500/30 bg-metaphor-panel p-4 shadow-md sm:p-5">
        <div className="flex items-center gap-2">
          <AlertOctagon className="h-5 w-5 text-rose-400" />
          <h2 className="text-base font-bold text-white sm:text-lg">
            取り返しのつかない要素（ネタバレなし確認表）
          </h2>
        </div>
        <div className="mt-3 space-y-2.5">
          {MISSABLE_POINTS.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-800 bg-metaphor-card p-3.5"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                    item.severity === '高'
                      ? 'bg-rose-600 text-white'
                      : 'bg-amber-600 text-white'
                  }`}
                >
                  重要度：{item.severity}
                </span>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{item.advice}</p>
            </div>
          ))}
        </div>
      </section>

      {/* セーブ進捗バックアップ・機種間引き継ぎ */}
      <section className="rounded-2xl border border-metaphor-border bg-metaphor-panel p-4 shadow-md sm:p-5">
        <h2 className="text-sm font-bold text-white sm:text-base">
          進捗データのバックアップ・端末間移行
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          チェック状態はこのブラウザに自動保存されています。PCとスマホで進捗を移したい場合はJSONコピー＆貼り付けをご利用ください。
        </p>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyBackup}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-amber-400"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? 'コピーしました！' : '現在の進捗JSONをコピー'}
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-950/50 px-3.5 py-2 text-xs font-medium text-rose-200 hover:bg-rose-900/60"
            >
              <RotateCcw className="h-4 w-4" />
              全チェックを初期化
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-bold text-white"
              >
                本当に初期化する
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs text-slate-300"
              >
                キャンセル
              </button>
            </div>
          )}
        </div>

        {/* インポート入力欄 */}
        <div className="mt-3 space-y-2">
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="別の端末でコピーした進捗JSONをここに貼り付けて復元できます"
            rows={3}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-2.5 text-xs text-slate-200 placeholder:text-slate-500 focus:border-amber-500 focus:outline-none"
          />
          {importText.trim().length > 0 && (
            <button
              type="button"
              onClick={handleImport}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-teal-400"
            >
              <Upload className="h-4 w-4" />
              貼り付けたJSONから進捗を復元
            </button>
          )}
          {importStatus === 'ok' && (
            <p className="text-xs font-bold text-emerald-400">進捗データを正常に復元しました！</p>
          )}
          {importStatus === 'err' && (
            <p className="text-xs font-bold text-rose-400">
              JSON形式が正しくありません。コピー内容を確認してください。
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
