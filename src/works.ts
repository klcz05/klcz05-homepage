// ↓↓↓ 分类：按这里的顺序显示在「全部」后面，名字、数量随便改
export const categories = ['宣传片', '广告', '纪录片', 'MV', '直播', '评测', '短片'];

export interface Work {
  id: string;
  title: string;
  /** 一句话介绍（可不填） */
  description?: string;
  /** 年份（可不填） */
  year?: string;
  /** 属于哪些分类（填上面 categories 里的名字），可以填多个 */
  tags: string[];
  /** B 站视频的 BV 号：填了就用 B 站播放器播放，并显示「去 B 站看」按钮 */
  bvid?: string;
  /** 自己的视频地址（不用 B 站时填）：本地放 public/videos/ 下写 './videos/xxx.mp4'，也可以填完整外链 */
  src?: string;
  /** 封面图：可以是 B 站封面链接，或放 public/posters/ 下写 './posters/xxx.webp'（建议 1280 宽以内）；不填则自动取视频画面 */
  poster?: string;
}

// ↓↓↓ 在这里增删你的作品。tags 就是分类，同一分类可以放任意多个视频 ↓↓↓
export const works: Work[] = [
  // ---- cdn.jurina.org 上的视频：用网站自己的播放器 ----
  {
    id: 'pidu-justice',
    title: '郫都司法一直在您身边',
    tags: ['宣传片'],
    src: 'https://cdn.jurina.org/v/d2LB3Jse',
    poster: './posters/郫都司法.webp',
  },
  {
    id: 'qingtian',
    title: '一份清甜予你热烈',
    tags: ['广告'],
    src: 'https://cdn.jurina.org/v/5d7GCkYz',
    poster: './posters/一份清甜.webp',
  },
  {
    id: 'lotus-sutra',
    title: '妙法莲华经',
    tags: ['MV'],
    src: 'https://cdn.jurina.org/v/NYCkQDI8',
    poster: './posters/妙法莲华经.webp',
  },
  {
    id: 'golden-childhood',
    title: '金色童年',
    tags: ['MV'],
    src: 'https://cdn.jurina.org/v/sZvhfbjz',
    poster: './posters/金色童年.webp',
  },
  {
    id: 'wahaha-ad',
    title: '娃哈哈 AD 钙奶广告',
    tags: ['广告'],
    src: 'https://cdn.jurina.org/v/dz3fG332',
    poster: './posters/哇哈哈.webp',
  },
  {
    id: 'at-least-you',
    title: '至少还有你',
    tags: ['MV'],
    src: 'https://cdn.jurina.org/v/CLQIO6oB',
    poster: './posters/至少还有你.webp',
  },
  {
    id: 'ceair',
    title: '东航宣传片',
    tags: ['宣传片'],
    src: 'https://cdn.jurina.org/v/i3eKFB0t',
    poster: './posters/东航宣传片.webp',
  },
  {
    id: 'train-happiness',
    title: '火车拉来的幸福生活',
    tags: ['纪录片'],
    src: 'https://cdn.jurina.org/v/YZ3m0hYh',
    poster: './posters/火车拉来的幸福生活.webp',
  },

  // ---- B 站视频：用 B 站嵌入播放器 ----
  {
    id: 'tianfu-star',
    title: '再见，最后的京蓉直达列车！｜“天府之星”号告别纪录片《最后一程》',
    description: '运行了 48 年的京蓉直达列车“天府之星”号迎来最后一天，我们和上百位铁路爱好者一起到现场送别。',
    year: '2026',
    tags: ['纪录片'],
    bvid: 'BV1HBktzuEie',
    poster: 'https://i1.hdslb.com/bfs/archive/2732de6dd673cef55c99fc82a261bb7cb454a6cc.jpg',
  },
  {
    id: 'start-dash',
    title: '【直播实例】宅舞《START: DASH!!》四机位切换实例',
    description: '第一次切文艺晚会：一台 750 切换台、四台 DVX200 摄像机完成的四机位直播切换。',
    year: '2024',
    tags: ['直播'],
    bvid: 'BV1V2qNYqEum',
    poster: 'https://i0.hdslb.com/bfs/archive/28ad786a7d8f921dfc0f1fe510b925b7c15a5586.jpg',
  },
  {
    id: 'hometown-food',
    title: '在外地吃家乡菜能吃出家的味道吗？',
    description: '总有人说在外地吃的家乡菜没灵魂，这次亲自去试试这个说法有几分真假。',
    year: '2024',
    tags: ['短片'],
    bvid: 'BV1ZFxYeGErF',
    poster: 'https://i1.hdslb.com/bfs/archive/1270dea8d38f6f0667e9e54275d2b70a1b7b4c06.jpg',
  },
  {
    id: 'nank-runner3',
    title: '你还在用传统耳机吗？自带 16G 内存、IP68 防水的“未来”耳机来了！｜南卡 Runner3 骨传导运动耳机评测',
    description: '漏音更少、IP68 防水能戴着游泳，还自带 16G 内存可以当 U 盘用。',
    year: '2024',
    tags: ['评测'],
    bvid: 'BV1RW421N7zL',
    poster: 'https://i2.hdslb.com/bfs/archive/b9ba70b43386fd24b996737955ac8c9253ccdb3d.jpg',
  },
];

export const profile = {
  name: 'klcz05',
  intro: '用镜头记录日常，用剪辑讲好故事。这里收录了我近期的一些作品。',
  links: [
    { label: 'Bilibili', href: 'https://space.bilibili.com/411619253' },
    { label: '邮箱', href: 'mailto:klcz173@gmail.com' },
  ],
};
