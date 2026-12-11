# 追獾者 · Dachshund Story

一座以 4K 多层 2.5D 视差长卷呈现的腊肠狗历史与全毛色博物典藏展（支持简体中文与英语即时切换）。

A 4K multi-plane 2.5D parallax story tracing six centuries of the Dachshund from Bavarian forests to modern homes, paired with an eight-coat museum exhibition in Chinese and English.

## 亮点特性

- **五幕 4K 三层视差长卷**：涵盖 15 世纪巴伐利亚晨雾封面、德意志密林獾洞、19 世纪维多利亚宫廷沙龙、20 世纪南法艺术画室与当代午后客厅，每幕由 `z-scene`、`z-mid`、`z-near` 三层独立景深合成。
- **四段物理遮罩转场**：冷杉树干横向穿行、胡桃木双开门对称开合、松木画案纵向推镜、胡桃木窗棂木柱切换，零重影过渡。
- **八色腊肠狗博物典藏展**：统一胡桃木展台与博物馆侧光下展示经典红棕、黑棕四眼、巧克力棕、英系奶油金（长毛）、银灰陨石、伊莎贝拉浅灰、德意志野猪刚毛与红白派斑，支持按被毛与花纹筛选及同台对比鉴赏。
- **双语支持与无障碍体验**：支持简体中文与英语即时切换（可通过 `?lang=en` 或 `?lang=zh-CN` 直达），遵循原生 `<dialog>`、键盘导航与 `prefers-reduced-motion` 偏好设置。

## 本地运行

纯静态站点，无需构建工具与后端接口，直接启动任意静态文件服务器即可浏览：

```bash
python3 -m http.server 8124
```

随后在浏览器打开 `http://localhost:8124`（或 `http://localhost:8124/?lang=en` 查看英文版）。
