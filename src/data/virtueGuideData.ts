import { BookGuide, DebateGuide, VirtueMilestone, VirtueSpotGuide } from '../types';

/**
 * 1. 王の資質「最短ロック解除フローチャート」（5段階マイルストーン）
 * 支援者イベントの足止めをゼロにするための、最短到達日・行動順序・最適選択肢まとめ
 */
export const VIRTUE_MILESTONES: VirtueMilestone[] = [
  {
    id: 'vm-01',
    stageLabel: 'STEP 1：最序盤の壁突破（第1拠点）',
    earliestDate: '見識Lv2：最短 6月14日(夜) ／ 包容力Lv2：最短 6月中旬〜7月7日(夜)',
    targetGoals: [
      { virtue: '見識', level: 2, unlockFor: '6/15〜：魔道器店の店主（商人）解禁依頼 ＆ 教会浄化解禁' },
      { virtue: '包容力', level: 2, unlockFor: '6/29以降：宿屋の幼い少女（施療師）ランク2解禁' },
    ],
    fastestSteps: [
      {
        action: '① 中央通りで「酒場宿の手伝い依頼（6/19期限）」受注 → 夜に手伝い実行 → 翌日報告 ＋ 夜に中央通りベンチ1回',
        timing: '6/13 夜 〜 6/14 夜',
        virtue: '見識',
        gainNote: '手伝い依頼報告（見識+4・時間消費なし）＋ ベンチ（見識+2）＝ 計+6（内部値16pt到達で最短6/14夜に 見識Lv2 達成！）',
        bestChoice: '酒場宿の手伝い：卵焼き「弱火で焼く」 ／ 隠し味「すりおろして煮る」（包容力+3も同時獲得）',
      },
      {
        action: '② 日陰通りの「薬配達依頼（6/16期限）」即達成（+4）＋ 夜の酒場宿での料理・手伝いを重ねる（各+3）',
        timing: '6/13 昼（消費なし）＋ 6/13・16・17 夜（＋7/7 夜）',
        virtue: '包容力',
        gainNote: '薬配達(+4) ＋ 夜の料理・手伝い大成功(+3×3〜4回)で、7/8昼の宿屋の少女R2までに確実に 包容力Lv2 到達！',
        bestChoice: '6/16夜の鳥料理：「教わった通りに作ろう」（包容力+3）',
      },
    ],
  },
  {
    id: 'vm-02',
    stageLabel: 'STEP 2：第2拠点到着前の先回り準備',
    earliestDate: '想像力Lv2：最短 6月25日(夜) ／ 説得力Lv2：最短 7月9日(夜)',
    targetGoals: [
      { virtue: '想像力', level: 2, unlockFor: '6/29〜：情報通の青年（道化）の指輪依頼受注条件（必要累計20pt）' },
      { virtue: '説得力', level: 2, unlockFor: '7/10夜：第4の仲間（盗賊）ランク2条件' },
      { virtue: '勇気', level: 2, unlockFor: '中盤の賞金首・依頼の基盤づくり' },
    ],
    fastestSteps: [
      {
        action: '①「探求課題 第1章（施療師R10）」報告（+4）＋ 中央通り「おしゃべりな老人（昼・夜可）」と2〜3回過ごす（+2×3）',
        timing: '6/19 昼・6/20 夜・6/21 夜（※6/21時点ではまだLv2には上がりません）',
        virtue: '想像力',
        gainNote: 'ここまでで下地 6〜10pt を確保（時間消費なしの探求課題報告+4も併用推奨）',
      },
      {
        action: '② 6/24〜25の鎧戦車移動中に『新世界旅行記』1回目（+4）＆ 夜の仲間交流2回（青年剣士+4・女騎士+4）を行う',
        timing: '6/24 昼・夜 〜 6/25 夜（鎧戦車移動中）',
        virtue: '想像力',
        gainNote: '①の下地 ＋ 移動中12pt で累計20ptに到達し、6/25夜に「想像力 Lv2」突破！（6/29の指輪依頼に間に合う）',
        bestChoice: '『新世界旅行記』1回目：どれでも同じ ／ 2回目：「お城だ」 ／ 3回目：「綺麗だ」',
      },
      {
        action: '③ 6/20・21昼「活動家の女(+2×2)」＋ 7/5移動中『頷かせる技術』1回目(+4) ＋ 7/8・7/9夜の「演説台(+4×2)」',
        timing: '6/20 昼 〜 7/9 夜',
        virtue: '説得力',
        gainNote: '合計 +16pt で 7/9夜までに確実に「説得力 Lv2」到達（翌7/10夜の第4の仲間R2にジャスト到達！）',
        bestChoice: '『頷かせる技術』1回目：「優位に立つため」 ／ 7/9討論：「税金は助け合う手段だ」',
      },
      {
        action: '④ 東の回廊依頼(+4) ＆ 砂漠の賞金首①(+4) ＋ 6/25・6/30移動中の青年剣士交流(+4×2)',
        timing: '6月中旬 〜 6月下旬',
        virtue: '勇気',
        gainNote: '街の自由行動枠を消費せずに 勇気Lv2 到達！',
      },
    ],
  },
  {
    id: 'vm-03',
    stageLabel: 'STEP 3：中盤前半の全資質 Lv3 突破（第2拠点〜港町移動）',
    earliestDate: '最短 7月6日 〜 7月22日',
    targetGoals: [
      { virtue: '見識', level: 3, unlockFor: '情報通の青年（道化）ランク2条件' },
      { virtue: '包容力', level: 3, unlockFor: '情報通の青年（道化）ランク4条件' },
      { virtue: '勇気', level: 3, unlockFor: '魔道器店の店主（商人）ランク5条件' },
      { virtue: '説得力', level: 3, unlockFor: '第2拠点の警備隊長（軍師）ランク5条件' },
      { virtue: '想像力', level: 3, unlockFor: '青年剣士（戦士）ランク6条件' },
    ],
    fastestSteps: [
      {
        action: '① 第2拠点の「演説台」で期間限定の討論3戦すべてに勝利する',
        timing: '7/6〜7/16の指定日（昼・夜どちらも可）',
        virtue: '説得力',
        gainNote: '1勝ごとに 説得力+4 ＆ 想像力+1（3勝で計+12！最速で 説得力Lv3 突破）',
        bestChoice: '①酒派：「酒では平等になれない」／ ②戦車派：「差別や貧困はどうする？」／ ③減税派：「税金は助け合う手段だ」',
      },
      {
        action: '② 7/17追加の本『在りし日のこと』を港町への移動中に3回読破する',
        timing: '7/17〜7/22 鎧戦車移動中',
        virtue: '包容力',
        gainNote: '選択肢なしで各回 +4 ＆ 読了ボーナス（一気に 包容力Lv3 突破！）',
      },
      {
        action: '③ 書斎施設で「探求課題 第2章（砲兵履修）」「第3章（商人R15）」を報告',
        timing: '7月上旬〜下旬（時間経過なし！）',
        virtue: '想像力',
        gainNote: '行動消費ゼロで計 想像力 +8（討論のおまけ+3と合わせて 想像力Lv3 到達！）',
      },
      {
        action: '④ 第2拠点の賞金首2件 ＋ 広場の「度胸試し（バンジー）」、道中の絶景＆女騎士交流',
        timing: '7月中旬の遠征 ＆ 空き枠',
        virtue: '勇気',
        gainNote: '賞金首（各+4）＋バンジー（勇気+4）で 勇気Lv3、絶景＋女騎士交流（見識+4）で 見識Lv3 到達！',
      },
    ],
  },
  {
    id: 'vm-04',
    stageLabel: 'STEP 4：中盤後半の全資質 Lv4 突破（港町〜南の島）',
    earliestDate: '最短 7月26日 〜 8月下旬',
    targetGoals: [
      { virtue: '見識', level: 4, unlockFor: '赤髪の女騎士（騎士）ランク7条件' },
      { virtue: '勇気', level: 4, unlockFor: '魔道器店の店主（商人）ランク7条件' },
      { virtue: '包容力', level: 4, unlockFor: '宿屋の幼い少女（施療師）ランク7条件' },
      { virtue: '想像力', level: 4, unlockFor: '第4の仲間ランク6 ＆ 第5の仲間中盤ランク条件' },
      { virtue: '説得力', level: 4, unlockFor: '第6の仲間（召喚）ランク6条件' },
    ],
    fastestSteps: [
      {
        action: '①【時限入手】港町・漁師宿広場の青年から本『魔法的未来』を貰い、鎧戦車で3回読破！',
        timing: '7/23〜8/12の晴/曇の昼に入手 → 遠征・航海中に読書',
        virtue: '見識',
        gainNote: '各回 +4 ＆ 読了ボーナス +4（計+16）＋ 港町の時限道具依頼（8/9期限）で最速 見識Lv4！',
        bestChoice: '1回目：「困る人が出る」 ／ 2回目：「すぐには難しそうだ」 ／ 3回目：「生きて考え続けるべきだ」',
      },
      {
        action: '② 港町の「演説台」で討論4戦すべてに正解して勝利する',
        timing: '7/23〜8/12の指定日（昼・夜可）',
        virtue: '説得力',
        gainNote: '1勝ごとに 説得力+5 ＆ 想像力+1（4勝で計+20！最速で 説得力Lv4 到達）',
        bestChoice: '④：「分け隔てなく助けよう」／ ⑤：「全て〜の受け売りだ」／ ⑥：「全ての種族で助け合おう」／ ⑦：「表面だけで美は決まらない」',
      },
      {
        action: '③ 8/14追加の本『※秘※詩集※見るな※』読破 ＋ 港町・島周辺の賞金首消化',
        timing: '8/14〜8月下旬',
        virtue: '勇気',
        gainNote: '選択肢なしで各回約 +5 ＆ 読了ボーナス ＋ 賞金首報酬で 勇気Lv4 到達！',
      },
      {
        action: '④ 港町の時限花依頼（8/10期限）＋ 夜に鎧戦車で第4の仲間と交流 ＋ 探求課題 第4章（15種履修）',
        timing: '8月上旬〜下旬',
        virtue: '包容力',
        gainNote: '包容力Lv4 ＆ 想像力Lv4 を無駄なく同時達成！',
      },
    ],
  },
  {
    id: 'vm-05',
    stageLabel: 'STEP 5：終盤の全5種 Lv5（MAX）コンプリート（山岳都市）',
    earliestDate: '最短 9月13日 〜 9月22日頃',
    targetGoals: [
      { virtue: '包容力', level: 5, unlockFor: '賞金稼ぎの格闘娘ランク6条件' },
      { virtue: '勇気', level: 5, unlockFor: '情報通の青年（道化）ランク7条件' },
      { virtue: '見識', level: 5, unlockFor: '第6の仲間（召喚）ランク7条件' },
      { virtue: '想像力', level: 5, unlockFor: '第7の仲間（狂戦士）ランク6条件' },
      { virtue: '説得力', level: 5, unlockFor: '第7の仲間（狂戦士）ランク8条件' },
    ],
    fastestSteps: [
      {
        action: '① 9/7追加『島の外の歩き方』読破 ＋ 第5拠点・上層の女性活動家と会話（250リーブ）',
        timing: '9/7以降 移動中 ＆ 9/13以降 街滞在時',
        virtue: '包容力',
        gainNote: '本（各回約+6＆ボーナス）＋ 上層活動家（1回で驚異の 包容力+7！）で即座に 包容力Lv5！',
      },
      {
        action: '② 9/13追加『よみ・かき・おてほん』読破 ＋ 探求課題 第5章・第6章報告',
        timing: '9/13以降',
        virtue: '想像力',
        gainNote: '本（各回約+6＆ボーナス）＋ 時間消費なしの課題報告2件で即座に 想像力Lv5！',
      },
      {
        action: '③ 第5拠点・上層の「演説台」で最後の討論（8人目）に勝利する',
        timing: '9/13, 14, 16, 18, 19, 21 のいずれか（昼・夜可）',
        virtue: '説得力',
        gainNote: '1回で 説得力+7 ＆ 想像力+2！（全討論勝利実績も同時に達成し 説得力Lv5 へ！）',
        bestChoice: '正解選択肢：「目の前のことも大事だ」',
      },
      {
        action: '④ 9月中旬の時限「候補者決闘依頼」＋ 賞金首 ＋ 闘技場（勇気） ／ 終盤ベンチ・絶景（見識）',
        timing: '9月中旬〜9月下旬',
        virtue: '勇気',
        gainNote: '終盤の街観察スポットは上昇量が+6〜+8に跳ね上がるため、不足分も1〜2回で全資質MAX完了！',
      },
    ],
  },
];

/**
 * 2. 鎧戦車の「読書（全7冊）」最適選択肢＆入手時期データベース
 * すべて読破すると実績「本の虫」も獲得可能
 */
export const BOOKS_DATA: BookGuide[] = [
  {
    id: 'book-01',
    title: '① 新世界旅行記',
    availableFrom: '6月下旬（鎧戦車解禁時から初期所持）',
    howToGet: '最初から鎧戦車の本棚に配置済み',
    isMissable: false,
    virtue: '想像力',
    totalGainNote: '最適選択肢で各回 +4 ＋ 3回目読了ボーナス +4（計 約+16）',
    choices: [
      { session: '1回目', bestAnswer: 'どれを選んでも上昇量同じ（変化なし）' },
      { session: '2回目', bestAnswer: '「お城だ」' },
      { session: '3回目', bestAnswer: '「綺麗だ」' },
    ],
  },
  {
    id: 'book-02',
    title: '② 頷かせる技術',
    availableFrom: '6月下旬（鎧戦車解禁時から初期所持）',
    howToGet: '最初から鎧戦車の本棚に配置済み',
    isMissable: false,
    virtue: '説得力',
    totalGainNote: '最適選択肢で各回 +4 ＋ 3回目読了ボーナス +4（6月中に説得力を上げられる貴重な手段！）',
    choices: [
      { session: '1回目', bestAnswer: '「優位に立つため」' },
      { session: '2回目', bestAnswer: '「怖がらせる」' },
      { session: '3回目', bestAnswer: '「とにかく頼み込む」' },
    ],
  },
  {
    id: 'book-03',
    title: '③ 在りし日のこと',
    availableFrom: '7月17日（昼）〜',
    howToGet: 'ストーリー進行で本棚に自動追加',
    isMissable: false,
    virtue: '包容力',
    totalGainNote: '選択肢による差なし（各回 +4前後 ＋ 読了ボーナス）',
    choices: [{ session: '1〜3回目', bestAnswer: '選択肢なし（読むだけで最大値上昇）' }],
  },
  {
    id: 'book-04',
    title: '④ 魔法的未来 【時限入手・要注意！】',
    availableFrom: '7月23日 〜 8月12日限定（昼・晴/曇のみ）',
    howToGet: '第3拠点（港町）の「漁師宿広場」水辺付近にいる青年活動家と会話して入手（※8/13以降消滅！）',
    isMissable: true,
    virtue: '見識',
    totalGainNote: '最適選択肢で各回 +4 ＋ 読了ボーナス +4（女騎士R7の「見識Lv4」突破の切り札！）',
    choices: [
      { session: '1回目', bestAnswer: '「困る人が出る」' },
      { session: '2回目', bestAnswer: '「すぐには難しそうだ」（または「厳しそうだ」）' },
      { session: '3回目', bestAnswer: '「生きて考え続けるべきだ」' },
    ],
  },
  {
    id: 'book-05',
    title: '⑤ ※秘※詩集※見るな※',
    availableFrom: '8月14日（昼）〜',
    howToGet: 'ストーリー進行（船旅開始時）で本棚に自動追加',
    isMissable: false,
    virtue: '勇気',
    totalGainNote: '選択肢による差なし（各回 約+5 ＋ 読了ボーナス）',
    choices: [{ session: '1〜3回目', bestAnswer: '選択肢なし（読むだけで最大値上昇）' }],
  },
  {
    id: 'book-06',
    title: '⑥ 島の外の歩き方',
    availableFrom: '9月7日（昼）〜',
    howToGet: 'ストーリー進行で本棚に自動追加',
    isMissable: false,
    virtue: '包容力',
    totalGainNote: '選択肢による差なし（各回 約+6 ＋ 読了ボーナスで超高効率！）',
    choices: [{ session: '1〜3回目', bestAnswer: '選択肢なし（読むだけで最大値上昇）' }],
  },
  {
    id: 'book-07',
    title: '⑦ よみ・かき・おてほん',
    availableFrom: '9月13日（昼）〜',
    howToGet: '第5拠点の自由行動開始以降、本棚に自動追加（※第7の仲間と読む特殊演出あり）',
    isMissable: false,
    virtue: '想像力',
    totalGainNote: '選択肢による差なし（各回 約+6 ＋ 読了ボーナスで超高効率！）',
    choices: [{ session: '1〜3回目', bestAnswer: '選択肢なし（読むだけで最大値上昇）' }],
  },
];

/**
 * 3. 演説台での「討論（全8戦）」発生日＆勝利確定の最適選択肢
 * 正解を選ぶと「説得力」大幅UP＋「想像力」ボーナス＋賞金＋全制覇実績！
 */
export const DEBATES_DATA: DebateGuide[] = [
  // 第2拠点（城塞の街）全3名
  {
    id: 'deb-01',
    regionLabel: '第2拠点（城塞の街）①',
    opponentHint: '快楽・酒を掲げる豪快な候補者',
    availableDates: '7/6、7/11、7/16 のいずれか1日（※7/16は作戦未クリア時注意）',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「酒では平等になれない」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +4 ／ 想像力 +1 ／ 2,500リーブ',
  },
  {
    id: 'deb-02',
    regionLabel: '第2拠点（城塞の街）②',
    opponentHint: '鎧戦車産業をアピールする女性候補者',
    availableDates: '7/7、7/12 のいずれか1日',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「差別や貧困はどうする？」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +4 ／ 想像力 +1 ／ 2,500リーブ',
  },
  {
    id: 'deb-03',
    regionLabel: '第2拠点（城塞の街）③',
    opponentHint: '税金廃止と自由を訴える眼鏡の候補者',
    availableDates: '7/9、7/14 のいずれか1日',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「税金は助け合う手段だ」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +4 ／ 想像力 +1 ／ 2,500リーブ',
  },

  // 第3拠点（港町）全4名
  {
    id: 'deb-04',
    regionLabel: '第3拠点（港町）④',
    opponentHint: '身近な困窮者支援を掲げる穏やかな候補者',
    availableDates: '7/23、7/28、8/3、8/8 のいずれか1日',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「分け隔てなく助けよう」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +5 ／ 想像力 +1 ／ 5,000リーブ',
  },
  {
    id: 'deb-05',
    regionLabel: '第3拠点（港町）⑤',
    opponentHint: '強者への服従を唱える威圧的な候補者',
    availableDates: '7/24、7/29、8/4、8/9 のいずれか1日',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「全て〇〇の受け売りだ」（※受け売りだと指摘する選択肢）',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +5 ／ 想像力 +1 ／ 5,000リーブ',
  },
  {
    id: 'deb-06',
    regionLabel: '第3拠点（港町）⑥',
    opponentHint: '特定種族の優位を主張する武闘派候補者',
    availableDates: '7/26、8/1、8/6、8/11 のいずれか1日',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「全ての種族で助け合おう」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +5 ／ 想像力 +1 ／ 5,000リーブ',
  },
  {
    id: 'deb-07',
    regionLabel: '第3拠点（港町）⑦',
    opponentHint: '外見の美しさばかりを誇る耽美派候補者',
    availableDates: '7/27、8/2、8/7、8/12 のいずれか1日',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「表面だけで美は決まらない」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +5 ／ 想像力 +1 ／ 5,000リーブ',
  },

  // 第5拠点（山岳都市）全1名
  {
    id: 'deb-08',
    regionLabel: '第5拠点（山岳都市・上層）⑧',
    opponentHint: '自然や未来の理想論を語る青年活動家（※港町で本をくれた人物）',
    availableDates: '9/13、9/14、9/16、9/18、9/19、9/21 のいずれか1日（※9/22期限注意！）',
    timeSlot: '昼・夜 どちらでも発生',
    bestChoice: '「目の前のことも大事だ」',
    virtueGains: ['説得力', '想像力'],
    rewardNote: '勝利時：説得力 +7 ／ 想像力 +2 ／ 10,000リーブ（全8戦制覇達成！）',
  },
];

/**
 * 4. 街の手伝い・住民対話 ＆ 鎧戦車での「仲間との過ごし方」最適選択肢リスト
 */
export const VIRTUE_SPOTS_DATA: VirtueSpotGuide[] = [
  {
    id: 'sp-01',
    category: '街の手伝い・住民',
    title: '第1拠点・酒場宿での「料理の手伝い」',
    availableFrom: '6/12 〜 9/22（夜）',
    timeSlot: '夜',
    virtue: '包容力',
    gainNote: '最適選択肢で 包容力 +3（ミス時は+2に減少）',
    bestChoices: [
      'わた雲卵焼き → 「弱火で焼く」',
      '隠し味の調整 → 「すりおろして煮る」',
      '宿屋の少女同行（野菜シチュー） → 「上の部分だけ使おう」',
      '宿屋の少女同行（魚介パン包み） → 「まずは魚の皮を取ろう」',
    ],
    note: '6/12〜19の時限依頼「酒場宿の手伝い」消化時にも同じ選択肢が出るため、必ず正解を選んで包容力+3と依頼報酬（見識+4）を両取りしましょう。',
  },
  {
    id: 'sp-02',
    category: '街の手伝い・住民',
    title: '第2拠点・街道広場の「度胸試し（バンジー）」',
    availableFrom: '7/1以降（昼）',
    timeSlot: '昼',
    virtue: '勇気',
    gainNote: '1回につき 勇気 +4（最大3回まで挑戦可能）',
    bestChoices: ['選択肢による減点なし（250→375→500リーブ支払いで実行）'],
    note: '3回すべて飛ぶと実績「スリルがお好き」を獲得。序盤の街行動より上昇効率が高く、換金アイテムも手に入ります。',
  },
  {
    id: 'sp-03',
    category: '街の手伝い・住民',
    title: '第5拠点（山岳都市）・上層の女性活動家との対話',
    availableFrom: '9/13以降（昼・夜）',
    timeSlot: '昼・夜',
    virtue: '包容力',
    gainNote: '1回で 包容力 +7（街アクション最高効率！）',
    bestChoices: ['250リーブを支払って話を聞くだけで +7 確定'],
    note: '格闘娘ランク6に必要な「包容力 Lv5」に少し足りない場合、ここで1〜2回話を聞くだけで一気にMAXへ到達します。',
  },
  {
    id: 'sp-04',
    category: '鎧戦車・仲間交流',
    title: '貴族出身の青年剣士と過ごす（武器の手入れ等）',
    availableFrom: '6月下旬〜（鎧戦車移動中）',
    timeSlot: '鎧戦車(昼/夜)',
    virtue: '勇気',
    gainNote: '勇気 +4〜5 ＋ MAG獲得',
    bestChoices: [
      '武器の手入れ：「持った時の直感」または「どんな武器も危ない」（MAG獲得量も増加）',
    ],
    note: '支援者ランク上げが発生していない移動時間の「勇気」稼ぎに有効です。',
  },
  {
    id: 'sp-05',
    category: '鎧戦車・仲間交流',
    title: '赤髪の女騎士と過ごす（盤上遊戯など）',
    availableFrom: '6月下旬〜（鎧戦車移動中）',
    timeSlot: '鎧戦車(昼/夜)',
    virtue: '見識',
    gainNote: '見識 +4〜5 ＋ MAG獲得',
    bestChoices: ['どの選択肢でも見識上昇量は同値（前向き・騎士道に沿う受け答えでMAG増加）'],
    note: '女騎士自身のランク7に「見識 Lv4」が必要なため、本を読み終えた後の移動時間におすすめです。',
  },
  {
    id: 'sp-06',
    category: '鎧戦車・仲間交流',
    title: '第4の仲間（小柄な武人）と過ごす',
    availableFrom: '7月上旬合流後〜（鎧戦車の夜）',
    timeSlot: '鎧戦車(夜)',
    virtue: '包容力',
    gainNote: '包容力 +4〜5 ＋ MAG獲得',
    bestChoices: ['選択肢による資質減点なし（落ち着いた選択肢でMAG増加）'],
    note: '夜限定で発生するため、昼の支援者イベントと競合せず「包容力」を伸ばせます。',
  },
  {
    id: 'sp-07',
    category: '鎧戦車・仲間交流',
    title: '第5の仲間（歌い手） ／ 第6の仲間（島の巫女） ／ 第7の仲間（青年）と過ごす',
    availableFrom: '8月下旬〜 / 9月中旬〜（鎧戦車移動中）',
    timeSlot: '鎧戦車(昼/夜)',
    virtue: '説得力',
    gainNote: '第5の仲間＝説得力UP ／ 第6の仲間＝想像力UP ／ 第7の仲間＝勇気UP＋主人公最大HP上昇！',
    bestChoices: ['後半加入メンバーほど1回あたりの資質上昇量が大きい（+5〜+6）'],
    note: '特に9月中旬合流の「第7の仲間」との過ごし方は、勇気と同時に主人公の最大HPも永続上昇するお得な行動です。',
  },
];
