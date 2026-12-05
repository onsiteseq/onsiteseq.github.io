---
layout: page
title: OnSiteSeq Agro — Питиозные гнили (Pythium/Globisporangium)
permalink: /pythium/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_pythium.svg" alt="Питиозные гнили" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Питиозные корневые гнили и демпинг-офф</h1>
  <p style="font-size: 1.2em; color: #555;">Три целевых вида Pythium/Globisporangium с RefCheck и реальными положительными контролями</p>
</div>

---

## Описание прототипа

CAPS-148 — это **не универсальный тест `Pythium spp.`**, а исследовательская панель для трёх явно перечисленных целей:

* **Pythium aphanidermatum**;
* **Globisporangium irregulare** (синоним Pythium irregulare);
* **Globisporangium ultimum** (синоним Pythium ultimum).

Каждый рид выбирает один лучший локус, затем сравниваются видовые группы. Отчёт различает поддержанную цель, недостаток данных, нецелевой сигнал и смесь. Не выполняются вызов расы/клады, мефеноксам-резистентность, полевой фенотип или рекомендация фунгицида.

<img src="/assets/images/diagrams/pythium_flow.svg" alt="FASTQ, один лучший локус на рид, RefCheck, голоса, один целевой вид и итоговые JSON/HTML" style="display:block;max-width:100%;height:auto;margin:1.5rem auto;">

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`; по умолчанию `map-ont`, для Illumina/Ion Torrent/454 — `sr`, для PacBio — `map-pb`.
* **На выходе:** целевой статус, голоса по локусам, QC и ограничения в JSON; HTML — в `results/archive/`.

**RUO. Только для научных исследований. Не для диагностики и не для автоматического назначения фунгицида.**

## Доступность продукта

| Платформа | Статус |
| :--- | :--- |
| **Исходный Snakemake** | RUO-прототип: 21 сценарий, 312 состояний и 65 идентичных файлов в двух DAG |
| **AMD64 Docker** | Образ опубликован; pull по digest/immutable-тегу и повторный полный offline-verify пройдены |
| **OnSiteSeq Cockpit Edge** | В разработке: ARM64-образ на Jetson не собран |
| **OnSiteSeq Cockpit Desktop** | В разработке |
| **OnSiteSeq Cloud / Caps** | **[CAPS-2026-00069](https://caps.onsiteseq.io/CAPS-2026-00069), active, cloud-amd64: verified** |

## Целевая матрица

| Цель | Обязательные локусы и версионированные записи |
| :--- | :--- |
| **P. aphanidermatum** | cox1 `QB310293.1`; cox2 `QB310295.1`; ITS `QB283046.1`; ypt1 `KJ755135.1` |
| **G. irregulare** | cox1 `LC944854.1`; cox2 `OL332026.1`; ITS `PZ885055.1`; ypt1 не подставляется |
| **G. ultimum** | cox1 `LC944874.1`; cox2 `PV009301.1`; ITS `QB033578.1`; ypt1 `KJ755180.1` |

В библиотеке 58 записей: три цели, нецелевые P. oligandrum/P. periplocum/P. dissotocum, другие оомицеты, Fusarium oxysporum, Rhizoctonia solani и хозяйские ITS Solanum lycopersicum/Cucumis sativus.

## Правила вызова

Пороги: aligned query ≥80, identity ≥0.75, score margin ≥4, минимум 10 голосов, доля победителя ≥0.60 и отрыв ≥0.20. При меньшем отрыве между локусами рид отбрасывается как неоднозначный. Это предотвращает двойной голос гомологичных cox1/cox2.

`PYTHIUM_TARGET_SUPPORTED_RUO` требует ровно одного целевого вида с PASS по всем обязательным локусам. Недостаток данных даёт `INSUFFICIENT_DATA`; смесь, конфликт или нецелевой сигнал — `SPECIES_REVIEW_REQUIRED`. NO-CALL не означает отсутствие патогена.

## RefCheck и повторяемость

* **Настоящий RefCheck 0.3.0 встроен в DAG: PASS по 58 записям, 80 проверок, 0 mismatch, 0 not_found.** Намеренно неверное основание `KJ755135.1` отклоняется с кодом 1.
* При `codon_start=1` дополнительно проверяется первый аннотированный остаток белка. Для частичных CDS с `codon_start=2/3` выполняется только базовая проверка, без неподдержанного остатка.
* Два полных DAG с read-only входом подтверждают 21 сценарий, 312 состояний и 65 побайтово совпадающих файлов.

## Реальные положительные контроли

| Цель | Открытый вход | Результат |
| :--- | :--- | :--- |
| **P. aphanidermatum** | `SRR234645 + SRR234646`, 454 WGS, 1 966 810 ридов | Поддержан: cox1/cox2/ITS и **ypt1=10** |
| **G. irregulare** | `SRR12618207`, MiSeq WGS, 361118 ридов | Поддержан: cox1/cox2/ITS; ypt1 не требуется |
| **G. ultimum** | `SRR042493`, 454 WGS, 469415 ридов | Поддержан: cox1/cox2/ITS и **ypt1=12** |

Отдельные библиотеки P. aphanidermatum имеют только 3 и 7 голосов ypt1; G. ultimum `SRR042494`/`SRR042495` — 4 и 7. Они остаются REVIEW, пороги не снижены. Объединённый вход P. aphanidermatum не является независимой валидацией изолята.

SHA256 и все семь реальных запусков сохранены в `pythium/public_controls.json`. Это не оценка предела обнаружения или полевой чувствительности.

## Код и первоисточники

* [Репозиторий OnSiteSeq Agro](https://gitverse.ru/onsiteseq/onsiteseq_agro)
* [Choi et al. 2015 — cox1/cox2 баркоды оомицетов](https://pubmed.ncbi.nlm.nih.gov/25728598/)
* [KJ755135.1](https://www.ncbi.nlm.nih.gov/nuccore/KJ755135.1) · [KJ755180.1](https://www.ncbi.nlm.nih.gov/nuccore/KJ755180.1)
* [SRR12618207](https://www.ncbi.nlm.nih.gov/sra/SRR12618207) · [SRR042493](https://www.ncbi.nlm.nih.gov/sra/SRR042493)
* [OnSiteSeq Agro — общий каталог](/agro/)
