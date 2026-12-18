---
layout: page
title: Дифференциальная экспрессия — DESeq2
permalink: /rnaseq-de/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_cloud.svg" alt="Дифференциальная экспрессия — DESeq2" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Дифференциальная экспрессия — DESeq2</h1>
  <p style="font-size: 1.2em; opacity: .75;">DESeq2 после проверки дизайна и контраста</p>
</div>

---

## Что делает инструмент

Инструмент выполняет DESeq2 Wald-анализ по gene counts или tximport после проверки дизайна и контраста. Возвращает log2FC, доверительные интервалы, p-value, BH FDR и диагностику нормализации.

Поддерживаются два условия, один контраст и аддитивные категориальные модели. Удаление batch не устраняет confounding. Только для научных исследований (RUO).

Карточка инструмента: [CAPS-2026-00061](https://caps.onsiteseq.io/CAPS-2026-00061)
