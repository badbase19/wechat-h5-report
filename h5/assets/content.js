/* =========================================================
   内容数据（可替换）
   - 改这里就能换标题、章节、图表、解读与数字，不用动 app.js
   - image 用相对路径：本文件在 h5/assets/，图片在 ../../analysis/output_real/
     即 h5/index.html 中解析为 ../analysis/output_real/fig_XX.png
   - 数字均取自 analysis/output_real/report.html 与
     docs/INTERPRETATION-DETAIL.md，请勿编造
   ========================================================= */

window.REPORT = {
  meta: {
    kicker: "OUR CHAT REPORT",
    title: ["鱼鱼", "狗狗"],
    subtitle: "我们的聊天记录报告",
    dateRange: "2025.10.23 — 2026.12.09",
    stats: [
      { value: "206,719", label: "条消息" },
      { value: "134,726", label: "条文本" },
      { value: "60", label: "周" }
    ],
    footnote: "数据：analysis/qq_real.csv · 仅展示已有分析结果"
  },

  chapters: [
    {
      id: "01",
      name: "概览",
      desc: "先看我们聊了多少、都发了些什么。",
      color: "#f59fb2",
      ink: "#34363c"
    },
    {
      id: "02",
      name: "节奏",
      desc: "一天里的两个高峰，和 60 周的起伏。",
      color: "#25b4aa",
      ink: "#ffffff"
    },
    {
      id: "03",
      name: "语言",
      desc: "我们最常说的词，和各自的口头禅。",
      color: "#7979e1",
      ink: "#ffffff"
    },
    {
      id: "04",
      name: "情绪",
      desc: "从一句一句里，量出一段关系的温度。",
      color: "#ec8473",
      ink: "#ffffff"
    }
  ],

  /* 新增内容页：插在 CHAPTER 01 与第 1 张图之间 */
  specialPage: {
    afterChapter: "01",
    title: "梦开始的地方",
    images: ["charu1.jpg", "charu2.jpg"],
    caption: "一切都起源于2025年10月23日互相道的第一句“我喜欢你”。"
  },

  /* 22 张图，按叙事顺序 */
  charts: [
    {
      fig: 1, chapter: "01", title: "消息类型",
      insight: "文字是底座，图片是鱼鱼的主场。看样子语音和视频才是狗狗的擅长呢ww",
      metrics: [
        { value: "134,726", label: "文本" },
        { value: "22,210", label: "图片" },
        { value: "4,834", label: "语音" }
      ]
    },
    {
      fig: 2, chapter: "01", title: "消息长度",
      insight: "中位 6 个字，大概包含了我们对互相的喜欢你吧ww\n而最长的3334字里到底包含着什么情感呢ww",
      metrics: [
        { value: "6 字", label: "中位数" },
        { value: "7.2 字", label: "均值" },
        { value: "3,334 字", label: "最长" }
      ]
    },
    {
      fig: 3, chapter: "02", title: "24 小时活跃",
      insight: "午休和深夜，是我们的双高峰。只有这两个时间才能捡回属于我们自己的意义，而在这个时间里鱼鱼也要比狗狗活跃的多呢ww",
      metrics: [
        { value: "22 点", label: "25,079 条" },
        { value: "12 点", label: "22,511 条" },
        { value: "23 点", label: "21,918 条" }
      ]
    },
    {
      fig: 4, chapter: "02", title: "每周活跃",
      insight: "周四最热，是不是因为回家的兴奋和对狗狗的想念在这周里达到了顶峰呢ww，周六最安静，是因为我们把主场搬到电话里了啦！。",
      metrics: [
        { value: "33,906", label: "周四最多" },
        { value: "21,740", label: "周六最少" },
        { value: "32,542", label: "周日" }
      ]
    },
    {
      fig: 5, chapter: "02", title: "按周活跃",
      insight: "2026 年 5–6 月，聊得最密。那时候我们在聊些什么话题呢ww",
      metrics: [
        { value: "5,870", label: "峰值周" },
        { value: "557", label: "最冷周" },
        { value: "60 周", label: "统计跨度" }
      ]
    },
    {
      fig: 6, chapter: "02", title: "聊天热情指数",
      insight: "60 周里，鱼鱼的条数一直更多。谢谢你一直在给狗狗主导话题，给狗狗积极回应哦！www",
      metrics: [
        { value: "0.85", label: "最高 E" },
        { value: "0.12", label: "最低 E" },
        { value: "0 周", label: "负值周" }
      ]
    },
    {
      fig: 7, chapter: "02", title: "年度热力图",
      insight: "热力图把 5–6 月的密集一眼画出来。但是狗狗更喜欢白色的日子，因为那时我们一起在外面见面的日子ww",
      metrics: [
        { value: "60 周", label: "横轴" },
        { value: "0–1200+", label: "每日条数" }
      ]
    },
    {
      fig: 8, chapter: "03", title: "鱼鱼的词云",
      insight: "鱼鱼的词云：狗狗、wwww、感觉、额。狗狗是第一位哦！好开心www",
      metrics: [
        { value: "84,600", label: "鱼鱼文本" },
        { value: "鱼形", label: "词云掩膜" }
      ]
    },
    {
      fig: 9, chapter: "03", title: "狗狗的词云",
      insight: "狗狗的词云：鱼鱼、亲亲、回家。亲亲鱼鱼哦————www",
      metrics: [
        { value: "50,126", label: "狗狗文本" },
        { value: "狗形", label: "词云掩膜" }
      ]
    },
    {
      fig: 10, chapter: "03", title: "合并词云",
      insight: "合并之后，两个人被对方和www填满了ww。",
      metrics: [
        { value: "134,726", label: "合并文本" },
        { value: "心形", label: "词云掩膜" }
      ]
    },
    {
      fig: 11, chapter: "03", title: "高频词 TOP50",
      insight: "这是我们两个人共用的高频词ww颜色越红说明用的越多哦www",
      metrics: [
        { value: "50", label: "个高频词" },
        { value: "0–1", label: "占比色条" }
      ]
    },
    {
      fig: 12, chapter: "04", title: "情感分布",
      insight: "整体偏正，狗狗的分数略高一点。狗狗是哄人高手wwww",
      metrics: [
        { value: "0.186 / 0.216", label: "均值（鱼/狗）" },
        { value: "68.7% / 71.2%", label: "正分占比" },
        { value: "30,000", label: "抽样条数" }
      ]
    },
    {
      fig: 13, chapter: "04", title: "鱼鱼的周均情感",
      insight: "鱼鱼的周均情感：年末最高，夏天最低。好像是因为和狗狗刚谈上，情绪高涨吗www",
      metrics: [
        { value: "0.341", label: "最高（12-29）" },
        { value: "0.053", label: "最低（07-20）" }
      ]
    },
    {
      fig: 14, chapter: "04", title: "狗狗的周均情感",
      insight: "狗狗的周均情感：1 月中最高。看起来狗狗是慢热型呢w请你多带动狗狗的情绪wwww",
      metrics: [
        { value: "0.457", label: "最高（01-12）" },
        { value: "−0.031", label: "最低（10-20）" }
      ]
    },
    {
      fig: 15, chapter: "04", title: "双方周均情感",
      insight: "合并看，整体在 0.1–0.3 之间。我们的情绪一直都是正数哦www8888888",
      metrics: [
        { value: "0.1–0.3", label: "周均区间" },
        { value: "60 周", label: "统计跨度" }
      ]
    },
    {
      fig: 16, chapter: "04", title: "平均情感折线",
      insight: "狗狗情绪一直在高点哦www而且我们的情绪好像也一直在影响对方样子ww",
      metrics: [
        { value: "r = 0.77", label: "相关系数" },
        { value: "59 / 60", label: "同为正的周" }
      ]
    },
    {
      fig: 17, chapter: "04", title: "鱼鱼的周累计情感",
      insight: "鱼鱼的周累计分：2026-01-05 最高。",
      metrics: [
        { value: "≈145", label: "最高周" },
        { value: "≈7", label: "最低周" }
      ]
    },
    {
      fig: 18, chapter: "04", title: "狗狗的周累计情感",
      insight: "狗狗的周累计分：1 月中出现峰值。",
      metrics: [
        { value: "136.66", label: "最高周" },
        { value: "99.77", label: "次高周" }
      ]
    },
    {
      fig: 19, chapter: "04", title: "双方周累计情感",
      insight: "合计看，1 月是情绪高点。那个月到底发生了些什么呢www",
      metrics: [
        { value: "≈265", label: "2026-01-05" },
        { value: "≈254", label: "2026-01-12" }
      ]
    },
    {
      fig: 20, chapter: "04", title: "累计情感折线",
      insight: "两条累计曲线同起同落。但是鱼鱼总是情绪表达最明显的那个，狗狗是不是也该多表达一下自己的情绪呢ww",
      metrics: [
        { value: "2026-01", label: "峰值月份" },
        { value: "2026-10", label: "低谷月份" }
      ]
    },
    {
      fig: 21, chapter: "04", title: "按小时的平均情感",
      insight: "看起来凌晨才是狗狗的专场，但是鱼鱼却会表现出悲伤呢。",
      metrics: [
        { value: "0.12–0.26", label: "白天区间" },
        { value: "个位数", label: "凌晨样本" }
      ]
    },
    {
      fig: 22, chapter: "04", title: "按小时的累计情感",
      insight: "在每天的睡觉时间前两个小时正是两个人宣泄情感的时候www",
      metrics: [
        { value: "22 点 / 12 点", label: "主要贡献时段" }
      ]
    }
  ],

  conclusions: [
    "   这是我和鱼鱼一起度过的第一年，也会是好多好多年中的第一年。因为鱼鱼在某个时间说过想看看年度总结，所以狗狗突发奇想做了一个这个ww这是狗狗第一次单纯为了一个人而去自己做项目。还有好多好多不足的地方，比如说太过数据化了，不够有意思，有很多模块狗狗自己也没有弄懂，但还是勉强吧只属于我们两个人的报告赶了出来。",
    "或许之后我们的聊天会因为物理上无法接触而更热烈，又或者会因为有更多的时间能够在一起了而变得冷清。但是这都是我们我们陪伴着对方的证明。这一份报告是我们在一起第一个年头的收尾，但也是我们即将开启的下一个年头的起始。我还要和你在一起好多好多的时间。",
    "直到世界的尽头",
    "最爱你的",
    "狗狗"
  ],

  footNote: ""
};
