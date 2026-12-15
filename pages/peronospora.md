---
layout: page
title: OnSiteSeq Agro — Ложная мучнистая роса подсолнечника и лука
permalink: /peronospora/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_peronospora.svg" alt="Ложная мучнистая роса подсолнечника и лука" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Ложная мучнистая роса подсолнечника и лука</h1>
  <p style="font-size: 1.2em; color: #555;">Два независимых RUO-пакета: Plasmopara halstedii и Peronospora destructor</p>
</div>

---

## Описание прототипов

Направление реализовано как **два раздельных пакета**, а не условный `Peronospora spp.`: подсолнечник — *Plasmopara halstedii* (в литературе также *P. helianthi*), лук — *Peronospora destructor*. У каждого пакета собственные целевые референсы, обязательные локусы, хозяйский контроль и итоговый статус.

<img src="/assets/images/diagrams/peronospora_flow.svg" alt="Два отдельных пакета с RefCheck, четырьмя обязательными локусами, NO-CALL и JSON/HTML" style="display:block;max-width:100%;height:auto;margin:1.5rem auto;">

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`. По умолчанию `map-ont`; для Illumina/Ion Torrent — `sr`, для PacBio — `map-pb`.
* **На выходе:** исследовательская видовая поддержка, голоса по локусам и QC в JSON; HTML — в `results/archive/`.
* **Чего нет:** вызова расы/клады, фениламидной устойчивости, полевого фенотипа, количественной mNGS и рекомендации обработки.

**RUO. Только для научных исследований. Не для диагностики и не для автоматического назначения фунгицида.**

## Доступность продукта

| Платформа | Статус |
| :--- | :--- |
| **Исходные Snakemake** | Два RUO-прототипа; каждый проверен на 14 сценариях, 336 состояниях и 44 идентичных файлах |
| **AMD64 Docker** | Два образа опубликованы в Harbor; pull по digest и повторный `network=none`/read-only verify пройдены |
| **OnSiteSeq Cockpit Edge** | В разработке: ARM64-образы на Jetson не собраны |
| **OnSiteSeq Cockpit Desktop** | В разработке |
| **OnSiteSeq Cloud / Caps** | Доступны две капсулы: [CAPS-2026-00117](https://caps.onsiteseq.io/CAPS-2026-00117) для P. halstedii и [CAPS-2026-00119](https://caps.onsiteseq.io/CAPS-2026-00119) для P. destructor; обе версии 0.1.1, `active`, `cloud-amd64: verified`; 0.1.0 — [CAPS-2026-00071](https://caps.onsiteseq.io/CAPS-2026-00071) и [CAPS-2026-00072](https://caps.onsiteseq.io/CAPS-2026-00072), superseded |

## Пакет для подсолнечника

Целевой организм — только *Plasmopara halstedii*:

| Локус | Версионированная запись |
| :--- | :--- |
| cox1 | `QB299683.1` |
| cox2 | `QB299684.1` |
| ITS | `PX648573.1` |
| ypt1 | `XM_024719101.1` |

## Пакет для лука

Целевой организм — только *Peronospora destructor*:

| Локус | Версионированная запись |
| :--- | :--- |
| cox1 | `KJ654046.1` |
| cox2 | `KJ654195.1` |
| ITS | `JQ966211.1` |
| nad9/cob | `MZ226685.1` |

Отсутствующие локусы не заменяются чужими записями: например, для P. destructor не подставляются ypt1/β-tub других видов.

## Общие правила и контроли

Каждый пакет содержит 36 версионированных FASTA/GenBank-записей: оба целевых вида, P. viticola, P. obducens, Pseudoperonospora cubensis/humuli, Phytophthora infestans, Botrytis cinerea и хозяйские ITS Helianthus annuus/Allium cepa.

Один рид сначала выбирает один лучший локус по alignment score; при отрыве <4 между локусами он отбрасывается как неоднозначный. Это исключает двойной голос гомологичных cox1/cox2. Затем сравниваются видовые группы: минимум 10 голосов, доля победителя ≥0.60 и отрыв ≥0.20.

`SPECIES_SUPPORTED_RUO` требует PASS целевого вида по всем четырём обязательным локусам. Недостаток данных даёт `INSUFFICIENT_DATA`; смесь или конфликт — `SPECIES_REVIEW_REQUIRED`. Дополнительные локусы остаются аудитом и не заменяют обязательные.

## RefCheck и повторяемость

* **Настоящий RefCheck 0.3.1 встроен в каждый DAG: PASS по 36 записям, 51 проверка, 0 mismatch, 0 not_found.** Намеренно неверная координата отклоняется с кодом 1.
* При `codon_start=1` проверяется также первый аннотированный остаток белка. Для частичных CDS с `codon_start=2/3` выполняется только базовая проверка: остаток через `refcheck genome` не заявляется.
* Два полных DAG на каждый пакет с read-only входом проверяют 14 сценариев, 336 состояний и 44 побайтово совпадающих файла.
* Контроли включают целевой вид, хозяина, другой целевой вид, родственные группы, низкую глубину, случайный вход, смесь и конфликт локусов.

## Открытые данные

Шесть реальных запусков сохранены в `peronospora_common/public_controls.json` с SHA256 входов и полными метриками:

| Вход | Результат |
| :--- | :--- |
| P. halstedii `SRR12618193`, Illumina MiSeq, 265700 ридов | REVIEW в обоих пакетах: cox1 неоднозначен, ITS/ypt1 недостаточны |
| P. halstedii `SRR24893994`, PacBio RS II, 27950 ридов | REVIEW в обоих пакетах; в целевом cox2 и ITS поддерживают P. halstedii, но cox1 AMBIGUOUS, ypt1 NO-CALL |
| P. destructor `SRR14921214`, WGA Ion Torrent, 582500 ридов | REVIEW в обоих пакетах; ITS сильно поддерживает P. destructor, но cox1 выбирает P. humuli, cox2 и nad9/cob NO-CALL |

**Ни один открытый вход не получил SPECIES_SUPPORTED_RUO.** Это честные контроли неполных/конфликтных данных, а не доказательство отсутствия патогенов и не оценка чувствительности. Пороги не снижены.

## Независимый аудит

Аудит не импортирует боевой `allele_votes.py`: 36 референсов нарезаны в **454 точных рида** обеих ориентаций при 150/300/800 п.н.; для каждого пакета получено **108 marker/preset записей и ноль межвидовых назначений**. Короткие cox1/cox2 P. halstedii иногда неотличимы между локусами и отбрасываются, но не присваиваются чужому виду. Все целевые локусы P. destructor имеют self-rate 1.0.

Расширенный аудит включает шесть реальных библиотек и **12 перекрёстных pack/input результатов**, все NO-CALL/AMBIGUOUS. У Qc52 и Qc9 подтверждены высокоидентичные нецелевые cox1-риды при сильном целевом ITS и недостатке митохондриальных локусов. DAOM 54452 имеет хозяина *Senecio suaveolens*, поэтому не считается чистым положительным контролем патогена подсолнечника.

**Аналитический код и пороги не изменены:** аудит не оправдывает ослабления gate. Для оценки реальной чувствительности нужны заранее спланированные независимые таргетированные положительные контроли с известным видом, хозяином и покрытием всех обязательных локусов. Методы, SHA256 и JSON — `peronospora_common/audit/`.

## Первоисточники

* [Choi et al. 2015 — cox1/cox2 баркоды оомицетов](https://pubmed.ncbi.nlm.nih.gov/25728598/)
* [Sharma et al. 2015 — геном P. halstedii](https://pmc.ncbi.nlm.nih.gov/articles/PMC4594904/)
* [Natesan et al. 2020 — геном P. destructor](https://pubmed.ncbi.nlm.nih.gov/32237963/)
* [NCBI Taxonomy — Plasmopara halstedii](https://www.ncbi.nlm.nih.gov/datasets/taxonomy/?term=Plasmopara%20halstedii)
* [NCBI Taxonomy — Peronospora destructor](https://www.ncbi.nlm.nih.gov/datasets/taxonomy/?term=Peronospora%20destructor)
* [OnSiteSeq Agro — общий каталог](/agro/)
