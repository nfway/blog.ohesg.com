---
title: 把 ESG 网址导航单独拎了出来：ohesg.com/123
date: 2026-12-25T19:20:00+08:00
category: notes
summary: 把原来的 /tool/nav/ 重新整理成了 ohesg.com/123，收了 50 个高频 ESG 官网入口、103 家国际机构档案，顺手放了两个纯本地排版小工具。
tags:
  - ohesg
  - 工具
related:
  - title: ohESG 123 · ESG 网址导航
    url: https://ohesg.com/123/
  - title: 国际 ESG 机构百科（103 家）
    url: https://ohesg.com/123/institutions/
  - title: 中文一键排版
    url: https://ohesg.com/123/tools/typeset/
  - title: 微信公众号排版
    url: https://ohesg.com/123/tools/wechat/
---

以前找 ESG 官网入口，靠的是工具箱里藏着的 `/tool/nav/`。那个页面原本偏“机构目录”，平时真要查财政部准则、生态环境部排放因子、港交所披露易或者 CBAM 官方页面，点起来还是绕。

干脆重新搭了个独立站点，挂在 [ohesg.com/123/](https://ohesg.com/123/)。原来的 `/tool/nav/` 已经做了 301 跳转，旧链接也能落过来。主站首页顶上的按钮改成了「ESG导航」，原来的「报告指南」挪进了「ESG报告工具箱」里。

这个站现在装了三样东西：

- **50 个高频 ESG 入口**：按国内监管、交易所披露、评级查询与申报、碳市场与排放因子、欧盟出海合规、ohESG 站内工具分组。尽量不放笼统的官网首页，直接指到对应的业务司局或 ESG 专题页。支持按地区筛选、输入 `/` 即时搜索、星标置顶和最近访问记录。
- **103 家国际 ESG 机构百科**：延续了原有的机构数据，补了 5 组生态关系图谱（能看清 ISSB、TCFD、SASB、CDSB、IIRC 这些年的合并和移交脉络）。在详情页里按 `⌘K` 可以直接切机构。
- **两个纯本地排版小工具**：我自己写报告、发公众号常用到，就顺手放进了 `/123/tools/`。
  - [中文一键排版](https://ohesg.com/123/tools/typeset/)：处理从 PDF 复制出来的断行、智能删中文空格同时保住英文间距、上下文标点保护、排版体检、修改前后对比、词组级繁简转换，也支持拖拽导入 UTF-8 / GBK / UTF-16 文件。
  - [微信公众号排版](https://ohesg.com/123/tools/wechat/)：Markdown 转公众号内联样式 HTML，留了素墨、浅绿、湖蓝、山吹黄、墨绿五套配色，支持衬线 / 无衬线字体切换、深色预览（复制回公众号仍保持浅色适配）和外链转文末脚注。两个工具之间还能直接点「发往公众号」把清洗好的正文传过去。

两个排版工具都在浏览器本地处理，文字不会上传服务器，草稿存在本机 `localStorage`。

如果发现哪个官网入口失效了，或者有你觉得常用的 ESG 网站没收进来，可以通过页面左侧的「纠错与收录」去 [ohesg.com/service/](https://ohesg.com/service/) 告诉我。
