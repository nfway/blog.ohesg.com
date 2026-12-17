---
title: CBAM工具先行，ohesg推出碳信用与碳核证指南
date: 2026-12-17T13:00:00+08:00
category: essays
summary: 欧盟 CBAM 进入正式期，国际客户的碳中和要求也在收紧，不少出海企业急着买碳信用却屡屡踩坑。这篇记一下 ohesg.com/tool/carbon-credits/ 两天半的搭建过程、数据结构化思路，以及企业该去哪一页找答案。
tags:
  - ohESG
  - 碳信用
  - 碳核证
  - CBAM
related:
  - title: CBAM专题（含英文）
    url: https://ohesg.com/eu-carbon/cbam/
  - title: 碳信用与碳核证指南首页
    url: https://ohesg.com/tool/carbon-credits/
  - title: 中国双轨与国际衔接
    url: https://ohesg.com/tool/carbon-credits/china.html
  - title: 采购通道与尽调自查
    url: https://ohesg.com/tool/carbon-credits/due-diligence.html
---

这两天把碳信用与碳核证指南推送到了 [ohesg.com/tool/carbon-credits/](https://ohesg.com/tool/carbon-credits/)。做这个工具，是因为越来越多出口制造企业开始打听“去哪买碳信用”，或者“自家屋顶光伏能不能做碳核证”。

## 一个常见误解

欧盟碳边境调节机制（CBAM）在 2026 年 1 月 1 日结束过渡期，进入强制实施阶段（年进口 50 吨起征，2027 年 2 月开售 CBAM 证书，2027 年 9 月 30 日前完成 2026 年度首次正式申报）。

既然要为产品里的隐含碳排放买单，那该怎么办？查过法规原文就会发现，没法靠直接买抵消信用解决。

- 2026 年 11 月 16 日，欧盟委员会通过实施条例 (EU) 2026/2498，明确了第三国碳价在 CBAM 中的扣减规则。边界划得很清楚：企业自己在自愿市场上买的碳信用，不管是国际的 VCS、Gold Standard，还是国内的 CCER，都不能直接拿来抵扣 CBAM 证书。
- 欧盟只认生产国强制碳定价机制（比如全国碳市场或碳税）下实际有效支付的碳价，包括该机制合规限额内使用碳信用所支付的价款；免费配额、税收返还等补偿要先扣掉。若涉及国际碳信用，还须是《巴黎协定》第 6.2/6.4 条授权签发的 ITMO，且不超过机制报告确认排放的 10%。

国内企业平时可能更熟悉全国碳市场配额（CEA）、国家核证自愿减排量（CCER）和绿证（GEC）。这几套制度在国内履约、绿电消纳和零碳工厂建设里运转得比较成熟。

全国碳市场也已被 (EU) 2026/2498 附件 II 列为合格碳定价机制（China National Emissions Trading System），但附件同时标注其主要补偿形式是免费配额和履约缺口上限（liability cap）；加上目前全国碳市场只覆盖直接排放、配额仍以免费分配为主，真正能折算出的实际有效碳价有限。

截至 2026 年 12 月，国内尚未建立公开签发通道，为 2021 年后的自愿信用或 CCER 国际转让提供东道国授权（LoA）与相应调整（CA）。因此，国内项目签发的信用目前还进不去 CORSIA 国际航空减排或新加坡碳税（ICC）通道。

而在欧美品牌方的供应链问卷、SBTi 净零标准以及 2026 年 9 月 27 日生效的欧盟反漂绿指令（2024/825）下，对方通常看重带 ICVCM CCP 标签的国际主流体系，同时严禁拿抵消信用直接包装成“产品碳中和”。

很多公司花冤枉钱，并不是不想合规，而是规则一跨国就换了套坐标系，少有人把几套规则摊在同一张桌面上讲清楚。这也是做 [ohesg.com/tool/carbon-credits/](https://ohesg.com/tool/carbon-credits/) 的初衷。

### 中国的减排、抵消和碳捕集能不能抵 CBAM？

1. **自家工厂真减排。** 靠节能改造、燃料替代、工艺改进把出口产品生产过程中的直接排放降下来，按 CBAM 方法学（(EU) 2025/2547）核算、监测并经核查后，产品嵌入排放变少，CBAM 证书自然少买。

2. **买 CCER、VCS、Gold Standard 等碳信用**：不能直接抵，但国内合规履约的 CCER 有一条窄通道。 自愿市场买的信用，CBAM 不认。如果企业本身是全国碳市场重点排放单位，按国内规则拿 CCER 去履约（目前抵销上限是应清缴配额量的 5%），为这部分 CCER 实际支付的价款，可以作为“在中国碳市场实际支付的碳价”参与 CBAM 扣减计算，再按出口产品分摊。

   

   同样，超出免费配额后购买 CEA 实际支付的价款，也计入国内碳市场碳价。有三个前提要注意：

   - 不是拿 CCER 吨数直接抵 CBAM；只有超出免费配额、实际花钱履约的那部分排放才可能形成可扣碳价，免费配额部分要先扣掉；
   - 申报的碳信用价格不得超过中国碳市场主要履约方式（如 CEA 市场价）的价格。
   - 国际碳信用要走这条通道，还必须是《巴黎协定》第 6.2/6.4 条授权签发的 ITMO，且不超过机制报告确认排放的 10%。CCER 只有“在国内强制碳市场里真的用来履约、真的花了钱”的那一小部分，才可能被欧盟认账。

3. **自有碳捕获项目（CCS/CCUS）：有条件能算，关键看捕集后的 CO2 去向。** 按 (EU) 2025/2547 附件 II B.8.2，化石源 CO2 只有送去长期地质封存（封存设施按 CBAM 规则监测、条件与欧盟法律等效），或用于生产被 (EU) 2024/2620 认定为“永久化学固定”的产品（目前主要是矿化建材，如碳酸盐骨料、碳酸化水泥/混凝土/砖瓦等），并且全链条具备计量、监测和可核查证据，实际封存或固定的那部分才能从嵌入排放中扣除。

   

   普通利用不算：尿素、甲醇、食品级 CO2、驱油（EOR）都不行；捕集了但没封存、没固定，或者证据链不全，也不能扣。厂内捕集后用于上述合格用途的，按同一规则执行。

所以中国企业的排查顺序应该是：先把自家设施的排放和证据链做扎实，再看国内碳市场实际支付的碳价（含合规使用的 CCER）能扣多少，最后再评估 CCS 或永久矿化项目；别指望买一批 VCS 或 CCER 就把 CBAM 账单抹平。

## 工具能做什么，企业需要的信息在哪里

碳信用领域的资料平时散落在标准官网、学术论文、登记簿后台和政策公报里。我们整理数据时定了一个原则：不按发证机构的组织架构排目录，而是按企业从“判断需不需要”到“花钱采购或立项核证”的实际工作流来拆页面。

如果你刚开始接触这块业务，可以按下面这条路线看：

1. **判边界与去向**：首页 [ohesg.com/tool/carbon-credits/](https://ohesg.com/tool/carbon-credits/)。

   > 首屏的情景决策图用来区分“买信用”和“做核证”两条路；往下是碳信用、碳配额、绿证三类凭证的用途与红线对照，以及交互式的合规边界诊断和自有项目可行性初筛，方便快速判断该不该进场。

2. **查核证体系与规则**：[ohesg.com/tool/carbon-credits/standards.html](https://ohesg.com/tool/carbon-credits/standards.html)。

   > 梳理了 ICVCM 的“两票机制”（10 项核心碳原则、13 家 CCP-Eligible 体系、50 项 CCP-Approved 方法学），并把 Verra VCS、Gold Standard、ACR、CAR 和中国 CCER 的规则版本、计入期、缓冲池比例、费用标准与 2026 年新变化拉在同一张表里对照。

3. **看项目类型、价格与避坑证据**：[ohesg.com/tool/carbon-credits/project-types.html](https://ohesg.com/tool/carbon-credits/project-types.html)。

   > 同样是 1 吨碳信用，REDD+ 报价可能不到 5 美元，生物炭和技术碳移除则超过 120 美元。这一页按 13 类项目列出了方法学、永久性、价格区间和质量风险，并把近几年受关注的 6 项质量实证研究（比如传统炉灶和部分森林项目的高估争议）整理成了卡片。

4. **理清中国双轨与跨境衔接**：[ohesg.com/tool/carbon-credits/china.html](https://ohesg.com/tool/carbon-credits/china.html)。

   > 集中整理了全国碳市场 CEA 与 CCER 的最新市场数据、截至 2026 年底发布的 20 项 CCER 方法学检索、绿证与零碳工厂的衔接关系，以及国内碳资产目前如何对接欧盟 CBAM、Article 6、CORSIA 和新加坡碳税。

5. **核对合规市场与反漂绿红线**：[ohesg.com/tool/carbon-credits/frameworks.html](https://ohesg.com/tool/carbon-credits/frameworks.html)。

   > 汇总了 CORSIA、新加坡碳税、欧盟 CBAM 和 Article 6 四大合规市场的准入条件，以及 SBTi、ESRS E1-7、欧盟 2024/825 指令等 10 个披露与反漂绿框架，文末附带 8 个公开查验工具的直达入口。买完信用能不能写进 ESG 报告、能不能印在包装上，可以先来这里核对。

6. **落地采购与尽职调查**：[ohesg.com/tool/carbon-credits/due-diligence.html](https://ohesg.com/tool/carbon-credits/due-diligence.html)。

   > 涉及签合同付钱时，这一页列出 3 种跨境采购通道、7 步尽调流程、登记簿验真与合同财税底线，内置一张 17 项尽调与质量自查清单，支持在线勾选进度，并一键导出成 Markdown 备忘录发给内部团队或法务审核。

7. **随手查术语和实务问答**：看报告或和供应商开会遇到陌生缩写，可以直接去 [ohesg.com/tool/carbon-credits/glossary.html](https://ohesg.com/tool/carbon-credits/glossary.html) 按 6 大分类实时搜索 49 项中英双语术语；出海企业常问的 23 个实操问题整理在 [ohesg.com/tool/carbon-credits/faq.html](https://ohesg.com/tool/carbon-credits/faq.html)。

## 一点说明

碳市场的规则和口径变化很快，比如 ICVCM 批准的方法学数量、各登记簿的签发注销统计、各国碳价扣减细则，隔几个月就会更新一轮。所有数据卡片都标了明确的统计截止日期（本版基线为 2026 年 12 月 15 日）和口径差异说明，使用时请注意核对。

如果你在做 CBAM 申报、填客户 ESG 问卷或采购碳信用时，发现有哪块规则还没覆盖，或者踩过具体的坑，欢迎反馈，我们会继续补全。
