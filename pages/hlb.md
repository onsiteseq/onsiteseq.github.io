---
layout: page
title: OnSiteSeq Agro — Хуанлунбин цитрусовых (HLB)
permalink: /hlb/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_hlb.svg" alt="Хуанлунбин цитрусовых (HLB)" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Хуанлунбин цитрусовых — CLas / CLaf / CLam</h1>
  <p style="font-size: 1.2em; color: #555;">Исследовательская панель четырёх локусов для дискриминации трёх видов Liberibacter с RefCheck</p>
</div>

---

## Описание прототипа

Панель предназначена для исследовательской молекулярной дискриминации **Candidatus Liberibacter asiaticus (CLas)**, **Ca. L. africanus (CLaf)** и **Ca. L. americanus (CLam)**. Это три целевых вида, связанных с хуанлунбином цитрусовых, а не универсальный тест `Liberibacter spp.`

Панель использует `dnaA`, `dnaE`, `murC` и `lysS`. Один рид выбирает один лучший локус, затем голосует за видовую группу. Положительный исследовательский вызов требует согласованной поддержки одной цели всеми четырьмя локусами. CLso, Liberibacter crescens, смеси и конфликт локусов не превращаются в PASS.

<img src="/assets/images/diagrams/hlb_flow.svg" alt="FASTQ, один лучший локус на рид, RefCheck, четыре видовых локуса и итоговые JSON или NO-CALL" style="display:block;max-width:100%;height:auto;margin:1.5rem auto;">

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`; по умолчанию `map-ont`, для коротких ридов можно явно выбрать `sr`, для PacBio — `map-pb`.
* **На выходе:** видовой статус, голоса по локусам, QC и ограничения в JSON; HTML — в `results/archive/`.

**RUO. Только для научных исследований. Не фитосанитарный диагноз и не рекомендация обработки.** Не выполняются вызов штамма или гаплотипа, SNP-кластеры, профаги, полевой фенотип и валидированная растительная или инсект mNGS.

## Доступность продукта

| Платформа | Статус |
| :--- | :--- |
| **Исходный Snakemake** | RUO-прототип: 14 сценариев, 232 состояния и 44 идентичных файла в двух DAG |
| **AMD64 Docker** | Образ опубликован; pull по digest и полный offline-verify пройдены |
| **OnSiteSeq Cockpit Edge** | В разработке: ARM64-образ на Jetson не собран |
| **OnSiteSeq Cockpit Desktop** | В разработке |
| **OnSiteSeq Cloud / Caps** | **[CAPS-2026-00122](https://caps.onsiteseq.io/CAPS-2026-00122), 0.1.2, active, cloud-amd64: verified**; 0.1.1 — [CAPS-2026-00112](https://caps.onsiteseq.io/CAPS-2026-00112), 0.1.0 — [CAPS-2026-00073](https://caps.onsiteseq.io/CAPS-2026-00073), обе superseded |

## Целевая матрица

| Группа | Обязательные локусы | Полный исходный геном |
| :--- | :--- | :--- |
| **CLas** | dnaA, dnaE, murC, lysS | `NC_012985.3`, psy62 |
| **CLaf** | dnaA, dnaE, murC, lysS | `CP004021.1`, PTSAPSY |
| **CLam** | dnaA, dnaE, murC, lysS | `NC_022793.1`, São Paulo |
| **CLso** | те же четыре нецелевых контроля | `CP002371.1`, CLso-ZC1 |
| **L. crescens** | те же четыре нецелевых контроля | `NC_019907.1`, BT-1 |

Дополнительно включены `Diaphorina citri` cox1 `PZ794793.1` и `Citrus sinensis` ITS `PV589351.1`. Всего 22 версионированных записи; исходные GenBank/FASTA и SHA256 закреплены в манифесте. Название штамма описывает референс и **не присваивается образцу**. По одному геному на группу нельзя доказать охват всего внутривидового разнообразия.

## Правила вызова

Пороги: aligned query ≥80 п.н., identity ≥0.75, score margin ≥4, минимум 10 голосов на локус, доля победителя ≥0.60 и отрыв ≥0.20. При малом отрыве между локусами рид не голосует.

`HLB_TARGET_SUPPORTED_RUO` требует ровно одного целевого вида с PASS по всем четырём обязательным локусам. Недостаток данных даёт `INSUFFICIENT_DATA`; смесь, конфликт или нецелевой сигнал — `HLB_REVIEW_REQUIRED`. NO-CALL не означает отсутствие патогена.

## RefCheck и повторяемость

* **Настоящий RefCheck 0.3.1 встроен в DAG: PASS по 22 записям, 41 проверка, 0 mismatch, 0 not_found.** Намеренно неверный нуклеотид `CLas__dnaA` отклоняется с кодом 1.
* Для 19 полноценных CDS проверяются нуклеотид и первый аннотированный остаток. Для frameshifted-псевдогена `lysS` у L. crescens и двух частичных/некодирующих хозяйских контролей проверяется только нуклеотид.
* RefCheck помог обнаружить двойное reverse-complement при нормализации CDS. Локальные координаты и coding orientation исправлены; исходная локация сохранена в provenance. Gate выполняется заново, а не обходится.
* Два полных DAG с read-only входом подтверждают **14 сценариев, 232 состояния и 44 побайтово совпадающих файла**: три цели, цель с хозяйским фоном, CLso, L. crescens, оба хозяина, низкая глубина, частичная панель, случайный вход, две смеси и конфликт локусов.

## Реальный контроль

`SRR8177702`, CLas YNJS7C, Illumina paired-end WGS, 110266 ридов / 55133 пар. Полный DAG дал `HLB_TARGET_SUPPORTED_RUO` для CLas: **dnaA=82, dnaE=140, murC=54, lysS=86** голосов, winner fraction=1.0 для каждого локуса.

SHA256 FASTQ: `8f9cb45ecc2aa20feee472e907d7ae8101d47abc8c238cf3dd20f075d4d2c51e`. Это один положительный пример, **не оценка предела обнаружения, чувствительности или специфичности, не Nanopore и не растительная/инсект mNGS**.

Для CLaf и CLam использованные ENA taxid-запросы не вернули запусков. Их реальная read-level валидация не заявляется; выполнены sequence-level и синтетические проверки. Это не доказательство отсутствия публичных данных вообще. Метаданные и фактические результаты сохранены в `hlb/public_controls.json`.

## Первоисточники

* [CLas NC_012985.3](https://www.ncbi.nlm.nih.gov/nuccore/NC_012985.3) · [CLaf CP004021.1](https://www.ncbi.nlm.nih.gov/nuccore/CP004021.1) · [CLam NC_022793.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_022793.1)
* [CLso CP002371.1](https://www.ncbi.nlm.nih.gov/nuccore/CP002371.1) · [L. crescens NC_019907.1](https://www.ncbi.nlm.nih.gov/nuccore/NC_019907.1)
* [Реальный контроль SRR8177702](https://www.ncbi.nlm.nih.gov/sra/SRR8177702)
* [OnSiteSeq Agro — общий каталог](/agro/)
