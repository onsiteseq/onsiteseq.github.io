---
layout: page
title: OnSiteSeq Agro — Ранний ожог (Alternaria solani)
permalink: /alternaria-solani/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_alternaria_solani.svg" alt="Alternaria solani" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Ранний ожог — Alternaria solani</h1>
  <p style="font-size: 1.2em; color: #555;">SDHI-маркеры и структурный вызов cytb F129L GI/GII</p>
</div>

---

## Описание капсулы

В [CAPS-2026-00057](https://caps.onsiteseq.io/CAPS-2026-00057) реализована исследовательская версия 0.2.0: шесть ядерных SDH-аллелей, видовые `GAPDH/RBP2/TEF1` и раздельный структурный вызов `cytb F129L` у GI/GII. Это продолжение CAPS-147 в задаче [CAPS-212](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-212/).

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`; по умолчанию `map-ont`, для Illumina — `sr`.
* **На выходе:** корневой и пообразцовые JSON, структурный `cytb.json`, ядерные вызовы, видовой контроль и HTML в `results/archive/`.
* **Чего нет:** доказательства фенотипа, рекомендации фунгицида, количественной представленности патогена и валидированной растительной mNGS-матрицы.

**RUO. Только для научных исследований. Не для диагностики и автоматического назначения обработок.**

## Доступность

| Платформа | Статус |
| :--- | :--- |
| **OnSiteSeq Cloud / Caps** | **[CAPS-2026-00057](https://caps.onsiteseq.io/CAPS-2026-00057) 0.2.0, active, cloud-amd64: verified** |
| **AMD64 Docker** | Pull по digest и immutable-тегу, повторный offline verify: 22 образца, 308 состояний, 111 идентичных файлов |
| **Предыдущая версия** | [CAPS-2026-00054](https://caps.onsiteseq.io/CAPS-2026-00054) 0.1.0 — `superseded` |
| **OnSiteSeq Cockpit Edge** | ARM64-образ на Jetson не собран |
| **OnSiteSeq Cockpit Desktop** | В разработке |

## Маркеры 0.2.0

| Мишень | Маркеры | Интерпретация |
| :--- | :--- | :--- |
| **AsSdhB** | H277Y/R = литературные H278Y/R | Аллели SDHI-устойчивости; фенотип требует подтверждения |
| **AsSdhC** | H134R | Аллель SDHI-устойчивости |
| **AsSdhC** | H134Q | Только ассоциация |
| **AsSdhD** | D123E, H133R | Аллели SDHI-устойчивости |
| **cytb** | F129L: TTA или CTC | Другие кодоны получают `OTHER`, а не положительный вызов |

## Структурный вызов GI/GII

FASTQ независимо картируется на два локальных геномных референса:

* **GI `DQ209284.1`**: пять экзонов и четыре интрона; нужны покрытие интрона 1 ≥90%, ≥10 ридов интрона и по ≥10 ридов на двух стыках.
* **GII `SRR15182838`**: экзоны 1+2 слиты; нужны ≥10 ридов через непрерывный стык.

PASS получает только одна структура. Две поддержанные структуры дают `AMBIGUOUS + NO-CALL`; неизвестная структура — `NO-CALL`, даже при высокой глубине кодона. `REF` без доказанной структуры запрещён.

После выбора структуры считаются полные кодоны 129 в одном риде при `MAPQ ≥10`, `BaseQ ≥13`: минимум 30 кодонов; `ALT` требует ≥10 точных `TTA`/`CTC` и AF ≥0.80. Смесь или другой кодон дают `OTHER`.

## Видовой контроль

`GAPDH`, `RBP2` и `TEF1` сравниваются у *A. solani*, *A. alternata*, *A. dauci* и *A. porri*. Это исследовательский флаг, а не окончательная идентификация. При видовом `NO-CALL` общий результат не выдаётся как уверенный анализ изолята.

## Проверка

* **[RefCheck](https://caps.onsiteseq.io/CAPS-2026-00055): 57 PASS**, плюс 12 структурных builder-проверок; изменённый GII `TTC→TTA` отклонён негативным контролем.
* Два verify внутри закреплённого AMD64-образа: **22 сценария, 7/7 маркеров, 308 состояний, 111 побайтно совпадающих файлов**, `network=none`, read-only input.
* Реальный GI ONT `SRR37517893`: `REF`, 131 `TTC`, покрытие интрона 1.000, стыки 63/125.
* Реальные GII: DE_NM006 `REF` 228 `TTC`; DE_NM007 `TTA` 247, AF 0.988; DE_NM011 `TTA` 1446, AF 0.984; DE_NM015 `CTC` 39, AF 1.000.
* Малые префиксы остаются `NO-CALL`; пороги не снижались.

Подробности — в [описании пайплайна](https://gitverse.ru/onsiteseq/onsiteseq_agro/src/branch/master/alternaria/README.md). Один GI ONT-контроль не является полной ONT/полевой валидацией. Локальные референсы не охватывают все митохондриальные структуры.

## Первоисточники

* [SdhB и SDHI у A. solani](https://pubmed.ncbi.nlm.nih.gov/23901829/)
* [Полевые QoI/SDHI-аллели](https://pubmed.ncbi.nlm.nih.gov/30673534/)
* [Структура cytb DQ209284.1](https://pubmed.ncbi.nlm.nih.gov/16688790/)
* [GI/GII и F129L](https://link.springer.com/article/10.1007/s10658-019-01826-8)
* [Открытые WGS PRJNA746421](https://pmc.ncbi.nlm.nih.gov/articles/PMC9624079/)
