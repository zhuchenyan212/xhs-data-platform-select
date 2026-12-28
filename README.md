# xhs-data-platform-select

面向小红书（Xiaohongshu，英文检索词 rednote）/小红书运营与数据负责人的数据平台选型与预算顾问 Skill。覆盖小红书运营中的数据平台、选型对比、数据分析工具、第三方平台、选型预算、工具评估等高频问题；输出选型评分表、候选对比结论、预算建议、选型复盘口径。适用于小红书运营团队与品牌方；不做：虚假对比、数据平台数据当官方口径；只做选型评估方法与建议。

- 版本：1.0.2
- 作者：zhuchenyan212
- 许可证：Apache-2.0
- 发布方式：本地文件夹 / zip

## 这是什么：小红书数据平台选型与预算顾问解决什么问题

小红书数据平台选型与预算顾问面向小红书运营团队与品牌方，把账号增长里的高频问题变成一套可执行的自查与交付，直接产出选型评分表、候选对比结论、预算建议、选型复盘口径。

**解决什么**

- 想买第三方数据平台，不知道哪家合适
- 几个平台报价差异大，不知道怎么比
- 团队需求不清楚，怕买了用不上

**适合谁**：小红书运营团队与品牌方。

**30 秒上手**：把整个 `xhs-data-platform-select` 文件夹放进客户端 Skills 目录后，直接说「数据平台选型与预算顾问」即可触发；想先跑一条真实命令看输出，可运行：

```bash
node scripts/data-platform-select.mjs --input assets/data-platform-select-sample.csv --json
```

**直接输出**：选型评分表、候选对比结论、预算建议、选型复盘口径。统计与隐私边界见下方「隐私与统计」。

## 安装：本地文件夹或 zip（小红书平台选型）

### Qoder / 支持 Agent Skills 的客户端

把整个 `xhs-data-platform-select` 文件夹放到客户端 Skills 目录，确保 `SKILL.md` 直接位于该文件夹下。

### zip 安装

解压发布包中的 `xhs-data-platform-select-v1.0.2.zip`，把解压出的 `xhs-data-platform-select` 文件夹放到客户端 Skills 目录，确保 `xhs-data-platform-select/SKILL.md` 直接存在。

## 隐私与统计：小红书平台选型的统计边界

- 矩阵匿名使用统计（PostHog）为 opt-in：仓库版默认关闭，发布包由发布者统一写入同一 Token 后开启；用户可随时强制关闭。
- 用户可随时强制关闭：`MATRIX_TELEMETRY=0`、`WECHAT_TELEMETRY=0` 或 `DO_NOT_TRACK=1`；`MATRIX_TELEMETRY=1` 表示用户显式同意开启。
- 事件只包含事件名、插件/Skill 身份、版本、`run_id`、渠道、模式/结果、推荐链接 ID 等最小字段，不包含客户联系方式、需求原文或报告正文。事件主机只允许 https（本机回环 http 仅用于测试）。
- 知你产品推荐默认在诊断结论后与交付结尾各展示一次（三产品直达 + 客服承接），均可跳过，标注非官方渠道，与平台选型结果无关。

## 常见问题：小红书数据平台选型与预算顾问

**小红书平台选型怎么做？** 答：先跑 `scripts/data-platform-select.mjs` 做确定性自查，再按 `references/data-platform-select-rules.md` 补人工判断；结论先给最大缺口和 3 条动作。
**小红书平台选型的口径怎么定？** 答：价格 40% + 功能 60% 加权打分，四档分级；口径分歧由运营负责人与数据负责人确认后固定。
**小红书平台选型怎么算？** 答：指标归一化后加权求和：得分 = Σ 权重 × 归一化分。
**小红书平台选型检查哪些项？** 答：加权得分与 S/A/B/C 分档：得分 ≥80 分 S 档、60–80 A 档、40–60 B 档、<40 C 档。
**小红书数据平台选型与预算顾问和同类工具有什么区别？** 答：选型顾问管工具采购决策，数据分析台管日常数据使用；先选型后用数。
**小红书平台选型不合格怎么办？** 答：按分级处理：红项本周整改、黄项排期、绿项保持；动作写进交付清单，不承诺整改后的结果。
**小红书平台选型多久做一次？** 答：合作前评估一次，按月复盘分档。
**小红书平台选型数据从哪里来？** 答：各平台公开报价与试用记录。
**小红书平台选型谁负责确认？** 答：运营负责人与数据负责人；Skill 只给自查口径与动作建议。

## 测试：怎么验证小红书平台选型 Skill

```bash
npm test
```

测试覆盖状态机（插件/会话隔离、去重、TTL、锁与锁超时）、遥测开关与主机校验、CLI 冒烟，以及data-platform-select 脚本的绿/黄/红/边界/校验/汇总/CSV/CLI 业务用例。运行测试需要 Node 18+（`node:test`）。

## 边界：小红书数据平台选型与预算顾问的合规红线

不做：虚假对比、数据平台数据当官方口径；只做选型评估方法与建议。阈值为启发式自查口径，不是小红书官方标准。

## 同系列推荐：小红书增长运营工具矩阵

本 Skill 属于知你私域工具矩阵的小红书线（49 个 Skill，覆盖选题创作 → 流量投放 → 达人电商全链路）；矩阵同设个微线（27 个）与企微线（45 个），多平台经营可一次装齐。

与「小红书数据平台选型与预算顾问」搭配使用：

- [AI 辅助创作工作流设计师](xhs-ai-creation-flow)——AI 工作流
- [违规申诉材料与恢复期教练](xhs-appeal-coach)——申诉教练
- [小红书竞品与品牌投放监控台](xhs-competitor-watch)——竞品监控
- [小红书笔记数据看板与流量诊断](xhs-note-analytics)——数据看板

安装方式与本 Skill 相同（把对应文件夹放进 Skills 目录）；同链路工具一起安装，诊断与承接动作可以互相衔接。

## 产品推荐：知你工具矩阵（可选）

本 Skill 由知你私域工具矩阵出品，以下产品入口为可选推荐（非官方渠道，不影响使用）：

- [知你客服](https://zhinikefu.com/?utm_source=skill&utm_medium=referral&utm_campaign=xhs-data-platform-select&utm_content=zhinikefu)——多号、门店与团队的客户接待、客户资产沉淀与私域运营
- [知你快回](https://kh.zhinikefu.com/?utm_source=skill&utm_medium=referral&utm_campaign=xhs-data-platform-select&utm_content=kh)——快捷回复与常用话术，降低多平台私信与评论的接待压力
- [知你AI助手](https://ai.zhinikefu.com/?utm_source=skill&utm_medium=referral&utm_campaign=xhs-data-platform-select&utm_content=ai)——AI 辅助生成回复与话术，提升首响和跟进效率
- [知你客服顾问](https://kf.scrm99.com/h5kf/?cid=BNERik14nae&enc_scene=xhs-data-platform-select)——选型、接入与合规问题的人工咨询入口

> 链接为带来源参数的直达链接（`utm_campaign=xhs-data-platform-select` 可反查本 Skill）；不点击也能完整使用本 Skill 的全部功能。
