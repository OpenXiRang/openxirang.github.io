export type Lang = 'en' | 'zh';

export const dict = {
  en: {
    nav: { world: 'Home', atlas: 'Catalog' },
    hero: {
      title: 'OpenXiRang',
      tag: 'Open chip ecosystem',
      lead: 'XiRang assembles hardware IP. ShouMu uses the register descriptions to generate the software that controls it.',
    },
    pillars: {
      title: 'From hardware to software',
      xr: 'XiRang',
      xrNote: 'Open hardware assembly tool',
      smu: 'ShouMu',
      smuNote: 'Hardware IR SDK',
    },
    atlas: {
      enter: 'Explore catalog',
      title: 'Project catalog',
      lead: 'Browse active packages by layer or search for a package or repository.',
      search: 'Search packages…',
      all: 'All',
      reset: 'No matches. Clear filters',
      active: 'active packages',
      repos: 'public repos',
      legacy: 'legacy',
      rows: (n: number) => `${n} shown`,
      name: 'package',
      repo: 'repository',
      stratum: 'stratum',
      spec: 'spec',
    },
    foot: {
      org: 'GitHub',
      xr: 'XiRang - 息壤',
      smu: 'ShouMu - 寿木',
      spec: 'xrspec v2.0',
      license: 'MIT · Apache-2.0 · MulanPSL-2.0',
    },
    theme: { light: 'Light mode', dark: 'Dark mode' },
  },
  zh: {
    nav: { world: '首页', atlas: '项目目录' },
    hero: {
      title: 'OpenXiRang',
      tag: '开源芯片生态',
      lead: '息壤装配硬件 IP，寿木依据寄存器描述生成控制这些硬件的软件接口和驱动。',
    },
    pillars: {
      title: '从硬件到软件',
      xr: '息壤',
      xrNote: '开源硬件装配工具',
      smu: '寿木',
      smuNote: '硬件语义 IR SDK',
    },
    atlas: {
      enter: '浏览目录',
      title: '项目目录',
      lead: '按层级浏览活跃包，或搜索包名和仓库名。',
      search: '搜索项目…',
      all: '全部',
      reset: '没有匹配的结果，清除筛选',
      active: '活跃包',
      repos: '公开仓',
      legacy: '存旧',
      rows: (n: number) => `${n} 条`,
      name: '包',
      repo: '仓库',
      stratum: '层级',
      spec: '规范',
    },
    foot: {
      org: 'GitHub',
      xr: 'XiRang - 息壤',
      smu: 'ShouMu - 寿木',
      spec: 'xrspec v2.0',
      license: 'MIT · Apache-2.0 · MulanPSL-2.0',
    },
    theme: { light: '日间模式', dark: '暗夜模式' },
  },
};

export type Dict = (typeof dict)['en'];
