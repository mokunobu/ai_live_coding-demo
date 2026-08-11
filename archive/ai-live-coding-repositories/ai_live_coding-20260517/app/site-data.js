export const navItems = [
  { href: '/services/', label: '支援内容' },
  { href: '/ai-dx/', label: 'AI/DX支援' },
  { href: '/process/', label: '進め方' },
  { href: '/company/', label: '会社情報' },
  { href: '/contact/', label: 'お問い合わせ' },
];

export const painPoints = [
  {
    title: 'AIを入れたが、現場で使われていない',
    text: '導入したツール、業務、判断基準の関係を整理し、任せる仕事を明確にします。',
  },
  {
    title: '研修をしたが、業務手順に残っていない',
    text: '学んだ内容を、現場で参照できる手順、チェックリスト、運用ルールへ落とし込みます。',
  },
  {
    title: '人にしか分からない判断が引き継げない',
    text: '属人化した判断、例外対応、確認観点を言葉にして共有できる形へ分けます。',
  },
  {
    title: 'システム化したいが、要件を言葉にできない',
    text: '画面を作る前に、仕事の流れ、入力、判断、出力を一緒に整理します。',
  },
];

export const services = [
  {
    slug: 'ai-dx',
    title: 'AI/DX導入支援',
    problem: 'AIやDXを進めたいが、どの業務に何を任せるか決まっていない。',
    support: '業務棚卸し、利用ルール、プロンプト、検証手順、定着フローを整理します。',
    outputs: ['業務棚卸し表', 'AI利用ルール案', '検証手順', '定着フロー'],
    href: '/ai-dx/',
  },
  {
    slug: 'system',
    title: '業務システム開発',
    problem: '人の判断に寄りすぎた作業を、仕組みとして残したい。',
    support: '要件整理、画面設計、開発、運用改善を支援します。',
    outputs: ['業務フロー', '画面要件', '運用ルール', '改善ログ'],
    href: '/services/#system',
  },
  {
    slug: 'infrastructure',
    title: 'IT基盤整備',
    problem: '業務を止めないための端末、ネットワーク、クラウド環境を見直したい。',
    support: '現場の使い方に合わせて、IT基盤の構成、運用、管理方法を整理します。',
    outputs: ['構成整理', '運用手順', '管理ルール', '見直し項目'],
    href: '/services/#infrastructure',
  },
  {
    slug: 'training',
    title: 'IT人材育成',
    problem: '研修を受けても、現場で使える状態に残らない。',
    support: '現場の課題を教材にし、使いながら身につく学びへ変えます。',
    outputs: ['研修設計', '演習課題', '復習手順', '現場適用メモ'],
    href: '/services/#training',
  },
  {
    slug: 'telework',
    title: 'テレワーク・配信支援',
    problem: 'リモート環境や配信環境を、業務に合わせて整えたい。',
    support: '機材選定、環境構築、利用方法のレクチャーまで支援します。',
    outputs: ['機材構成', '配信手順', '運用チェック', '利用説明'],
    href: '/services/#telework',
  },
];

export const aiDxTopics = [
  {
    title: 'DX推進支援',
    facts: ['社内DX推進の困りごとの支援', 'KintoneやGaroonなどの導入・カスタマイズ対応'],
    caution: '製品名、商標表記、対応実績は公開前に確認します。',
  },
  {
    title: 'AI導入利活用支援',
    facts: [
      'AI駆動開発環境構築',
      '基幹業務へのAI適用',
      'カスタマーサポートへのAI適用',
      'AI活用システム開発',
      'AI利活用研修',
    ],
    caution: '成果保証に見える表現へ強めず、対応範囲と検証手順を分けて説明します。',
  },
];

export const processSteps = [
  {
    label: '診断',
    title: '知識が止まっている場所を見つける',
    text: 'ツール、研修、業務、判断、手順のどこで詰まっているかを確認します。',
  },
  {
    label: '整理',
    title: '判断、手順、例外対応を言葉にする',
    text: '人にしか分からない判断を、共有できる単位へ分けます。',
  },
  {
    label: '設計',
    title: '現場で使う形へ変換する',
    text: 'AI利用ルール、研修課題、画面要件、業務フローへ落とし込みます。',
  },
  {
    label: '実装',
    title: 'AI、システム、ドキュメントへ反映する',
    text: '必要な仕組みを作り、現場で試せる状態にします。',
  },
  {
    label: '定着',
    title: '運用ルールと改善サイクルを作る',
    text: '使い続けるための確認項目と更新方法を決めます。',
  },
  {
    label: '確認',
    title: '業務で使えた変化を確認する',
    text: '成果を断定せず、使われた場面と残った課題を確認します。',
  },
];

export const deliverables = [
  {
    title: '業務フロー整理',
    text: '作業、判断、確認、出力を分け、システム化やAI活用の前提を作ります。',
  },
  {
    title: 'AI利用ルール',
    text: 'AIに任せる作業、任せない作業、確認者、検証方法を整理します。',
  },
  {
    title: '研修後の手順書',
    text: '研修内容を現場で再利用できる手順、チェックリスト、演習へ変換します。',
  },
  {
    title: '画面要件メモ',
    text: '作る前に、入力、表示、判断、権限、例外処理を言葉にします。',
  },
];

export const companyFacts = [
  { label: '会社名', value: '株式会社ナレッジグローツリー', status: '確認済み' },
  { label: '代表取締役', value: '奥信 将人', status: '確認済み' },
  { label: '設立', value: '令和2年10月', status: '確認済み' },
  { label: '資本金', value: '50万円', status: '確認済み' },
  { label: '代表電話', value: '050-5308-1378', status: '確認済み' },
  { label: '所在地', value: '公開前に正本確認', status: '要確認' },
];

export const noticeItems = [
  { label: '令和4年決算書', status: '移行対象' },
  { label: '令和3年決算書', status: '移行対象' },
  { label: '令和2年決算書', status: '移行対象' },
];

export const consultationTopics = [
  'AI/DX導入支援',
  '業務システム開発',
  'IT基盤整備',
  'IT人材育成',
  'テレワーク・配信支援',
  'まだ整理できていない',
];
