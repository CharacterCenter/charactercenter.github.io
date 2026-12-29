/**
 * cursor.com 首页复刻模板 · 文案与链接（中文版）
 * ------------------------------------------------------------------
 * 所有可替换的文案都集中在这里，改文案只需要改这个文件。
 * 中文为对照翻译，方便理解各区块布局与信息层级；
 * 品牌名（Cursor / Grok / CLI / Gemini 等）保留原文。链接统一用 '#' 占位。
 */

export interface NavLink {
  label: string
  href: string
  ext?: boolean
}

export interface NavColumn {
  title?: string
  items: NavLink[]
}

export interface NavItem {
  label: string
  href: string
  columns?: NavColumn[]
}

export const nav: { links: NavItem[]; bilibili: string; github: string; download: string } = {
  links: [
    {
      label: '资源',
      href: '#',
      columns: [
        {
          items: [
            {
              label: '在线预设库',
              href: 'https://github.com/CharacterCenter/CharacterCenter-Preset'
            }
          ]
        }
      ]
    },
    {
      label: '软件',
      href: '#',
      columns: [
        { items: [{ label: '项目主页', href: 'https://github.com/CharacterCenter' }] }
      ]
    },
    {
      label: '社区',
      href: '#',
      columns: [{ items: [{ label: 'QQ群 1130531420', href: '' }] }]
    },
    {
      label: '教程',
      href: '#',
      columns: [
        { items: [{ label: 'B站视频教程', href: 'https://space.bilibili.com/4028423' }] }
      ]
    }
  ],
  bilibili: 'https://space.bilibili.com/4028423',
  github: 'https://weivis.github.io/',
  download: 'https://github.com/CharacterCenter/CharacterCenter'
}

/** 首屏全屏品牌公告（cursor.com 当前顶部画面） */
export const announce = {
  brand: 'Character Center 角色中心',
  lines: ['专业影视人设外观AIGC生成软件', '为CG影视角色卡工作流三视图而设计'],
  note: '本软件为开源免费软件，请勿相信任何收费行为'
}

/** 主 Hero */
export const hero = {
  title: 'CharacterCenter 是 AI 影视工作流的角色卡与人设图工具'
}

/** 适用领域条（原客户 Logo 墙位） */
export const logos = {
  title: '无限创作的可能性',
  items: [
    { name: '短剧' },
    { name: '影视' },
    { name: '模特' },
    { name: '游戏' },
    { name: 'CG' },
    { name: '同人' },
    { name: '插画' },
    { name: '主图' }
  ]
}

export type FeatureMock = 'mission' | 'presets' | 'poses' | 'gal' | 'decompose'

export interface FeatureShot {
  src: string
  alt: string
  width: number
  height: number
}

export interface FeatureItem {
  title: string
  desc: string
  link?: string
  href?: string
  mock: FeatureMock
  /** true = 视觉在左、文字在右 */
  flipped: boolean
  /** 可选：在文字下方展示一张小图（替代链接位置） */
  shot?: FeatureShot
}

/** 四段交替排布的特性 */
export const features: FeatureItem[] = [
  {
    title: '强大的自定义功能和生态',
    desc: '通过上传自己的图片素材或选择线上预设库中的服装预设可快速搭建出各种不同的人物穿搭造型',
    link: '预设库Git仓库',
    href: 'https://github.com/CharacterCenter/CharacterCenter-Preset',
    mock: 'presets',
    flipped: false
  },
  {
    title: '自由动作，不被限制',
    desc: '自带动作库功能，可以自己调整出想要的动作姿势，并保存成素材，自由使用',
    mock: 'poses',
    flipped: true,
    shot: {
      src: '/feature-pose-library.png',
      alt: '动作库面板：展示已保存的“未命名动作”与“新建动作”入口',
      width: 441,
      height: 361
    }
  },
  {
    title: '轻松制作AICG，Galgame插画',
    desc: '内置的动作库和预设可满足大部分galgame动作需求，轻松制作游戏素材',
    mock: 'gal',
    flipped: false
  },
  {
    title: '美术工底不行不要急',
    desc: '可以逆向你选中的图片，提取出图中的穿搭变为素材使用到你的角色工程上',
    mock: 'decompose',
    flipped: true
  }
]

export interface Voice {
  quote: string
  name: string
  role: string
  tint: string
}

/** 用户评价 */
export const voices: { title: string; items: Voice[] } = {
  title: '构建软件的新方式。',
  items: [
    {
      quote:
        '从一个批次到下一个批次简直是天壤之别，采用率从个位数涨到 80% 以上。它像野火一样蔓延，最优秀的构建者都在用 Cursor。',
      name: 'Diana Hu',
      role: 'Y Combinator 普通合伙人',
      tint: 'linear-gradient(135deg,#c4472a,#f0a06c)'
    },
    {
      quote:
        '我最喜欢的企业级 AI 服务是 Cursor。我们大约 40,000 名工程师每个人都在用 AI 辅助，生产力提升惊人。',
      name: 'Jensen Huang',
      role: 'NVIDIA 总裁兼 CEO',
      tint: 'linear-gradient(135deg,#2f3a2a,#7e8f5a)'
    },
    {
      quote:
        '最好的 LLM 应用都带一个「自主度滑块」：由你决定给 AI 多少独立性。在 Cursor 里，你可以用 Cmd+K 做精准编辑，也可以用全自主的智能体模式放手让它干。',
      name: 'Andrej Karpathy',
      role: 'Eureka Labs CEO',
      tint: 'linear-gradient(135deg,#3b3a55,#8d86b8)'
    },
    {
      quote:
        'Cursor 很快从几百名 Stripe 员工扩展到数千名极热情的员工。我们在研发和软件创造上的投入超过任何其他事业，而让这个过程更高效会带来显著的经济回报。',
      name: 'Patrick Collison',
      role: 'Stripe 联合创始人兼 CEO',
      tint: 'linear-gradient(135deg,#4a5a7a,#9fb6d6)'
    },
    {
      quote:
        '目前我付费使用的最有用的 AI 工具，毫无疑问是 Cursor。它很快，在需要的地方自动补全，括号处理得当，快捷键合理，还能自带模型……一切都整合得很好。',
      name: 'shadcn',
      role: 'shadcn/ui 作者',
      tint: 'linear-gradient(135deg,#6a3b5c,#d69ab8)'
    },
    {
      quote:
        '当程序员确实越来越有趣了。我们才做到了可能性的 1%，而在 Cursor 这样的交互体验里，像 GPT-5 这样的模型才最闪耀。',
      name: 'Greg Brockman',
      role: 'OpenAI 总裁',
      tint: 'linear-gradient(135deg,#33322e,#8b877c)'
    }
  ]
}

export type FrontierVisual = 'models' | 'mobile' | 'code'

export interface FrontierCard {
  title: string
  desc: string
  link: string
  visual: FrontierVisual
}

/** Stay on the frontier · 三张卡片 */
export const frontier: { title: string; cards: FrontierCard[] } = {
  title: '始终站在前沿',
  cards: [
    {
      title: '每项任务都用最合适的模型',
      desc: '在 OpenAI、Anthropic、Gemini、SpaceXAI 与 Cursor 的最新模型之间自由选择。',
      link: '探索模型 ↗',
      visual: 'models'
    },
    {
      title: '用自主智能体开发',
      desc: '同时派出成队的智能体，并行处理宏大的任务，持续数小时甚至数天。',
      link: '了解云端智能体 ↗',
      visual: 'mobile'
    },
    {
      title: '打造经久耐用的软件',
      desc: '超过半数的《财富》500 强企业信赖我们，安全、大规模地加速开发。',
      link: '探索企业版 ↗',
      visual: 'code'
    }
  ]
}

/** 团队介绍条 */
export const team = {
  text: 'Cursor 是一支应用研究团队，致力于构建软件开发的未来。',
  link: '加入我们 →'
}

/** 底部 CTA */
export const cta = {
  title: '立即下载CharacterCenter',
  button: {
    label: '立即下载',
    icon: '⤓',
    href: 'https://github.com/CharacterCenter/CharacterCenter'
  }
}

/** 页脚 */
export const footer = {
  columns: [
    {
      title: '资源',
      links: [
        {
          label: '在线预设库',
          href: 'https://github.com/CharacterCenter/CharacterCenter-Preset',
          ext: true
        }
      ]
    },
    {
      title: '软件',
      links: [
        { label: '项目主页', href: 'https://github.com/CharacterCenter', ext: true }
      ]
    },
    {
      title: '社区',
      links: [{ label: 'QQ群 1130531420', href: '' }]
    },
    {
      title: '教程',
      links: [
        { label: 'B站视频教程', href: 'https://space.bilibili.com/4028423', ext: true }
      ]
    },
    {
      title: '条款与政策',
      links: [
        { label: '基于GPL-3.0开源', href: 'https://www.gnu.org/licenses/gpl-3.0.html', ext: true }
      ]
    }
  ],
  product: 'CharacterCenter',
  brand: 'WeiVi',
  note: '本软件为开源免费软件，请勿相信任何收费行为'
}
