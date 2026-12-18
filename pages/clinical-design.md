---
layout: page
title: OnSiteSeq clinical.design.continuous — размер выборки при непрерывном исходе
permalink: /clinical-design/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_clinical_design.svg" alt="Размер выборки при непрерывном исходе" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Размер выборки при непрерывном исходе</h1>
  <p style="font-size: 1.2em; opacity: .75;">Назначение и главное ограничение инструмента</p>
</div>

---

## Что делает инструмент

Инструмент рассчитывает размер выборки для двухрукого превосходства по непрерывному исходу с помощью точного нецентрального t-распределения. Возвращает достигнутую мощность, поправку на выбывание и анализ чувствительности.

Расчёт сверяется с R power.t.test. Двоичный исход и время до события не входят в этот профиль (RUO).

Карточка инструмента: [CAPS-2026-00144](https://caps.onsiteseq.io/CAPS-2026-00144)
