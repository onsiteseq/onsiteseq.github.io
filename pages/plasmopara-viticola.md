---
layout: page
title: OnSiteSeq Agro — Милдью винограда (Plasmopara viticola)
permalink: /plasmopara-viticola/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_plasmopara_viticola.svg" alt="Plasmopara viticola" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Ложная мучнистая роса винограда — Plasmopara viticola</h1>
  <p style="font-size: 1.2em; color: #555;">Исследовательская видовая панель, cytb QoI/QiI/QoSI и CesA3 CAA с RefCheck</p>
</div>

---

## Описание прототипа

*Plasmopara viticola* — оомицет и возбудитель милдью винограда. В `onsiteseq_agro` реализован отдельный RUO-прототип **CAPS-149 версии 0.1.0**: видовая поддержка оценивается по четырём локусам, затем маркеры cytb и CesA3 вызываются по полным кодонам в одном риде. Для cytb дополнительно проверяются структура CDS и две шестибазовые вставки.

<img src="/assets/images/diagrams/plasmopara_viticola_flow.svg" alt="Схема: FASTQ, видовые локусы, полные кодоны, структура cytb и RefCheck проходят контроли и дают JSON/HTML либо NO-CALL" style="display:block;max-width:100%;height:auto;margin:1.5rem auto;">

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`; режим `wgs` или полный `cytb_amplicon`. По умолчанию `map-ont`, для Illumina — `sr`.
* **На выходе:** раздельные статусы вида, cytb и CesA3 в JSON; HTML — в `results/archive/`.
* **Чего нет:** вызова клады, полевого фенотипа, фениламидной устойчивости, количественной mNGS и рекомендации обработки.

**RUO. Только для научных исследований. Не для диагностики и не для автоматического назначения фунгицида.**

## Доступность продукта

| Платформа | Статус |
| :--- | :--- |
| **Исходный Snakemake** | RUO-прототип: 32 WGS-сценария, 726 состояний и 202 идентичных файла в повторных DAG |
| **AMD64 Docker** | Образ опубликован; pull по digest/immutable-тегу и повторный полный offline-verify пройдены |
| **OnSiteSeq Cockpit Edge** | В разработке: ARM64-образ на Jetson не собран |
| **OnSiteSeq Cockpit Desktop** | В разработке |
| **OnSiteSeq Cloud / Caps** | **[CAPS-2026-00065](https://caps.onsiteseq.io/CAPS-2026-00065), active, cloud-amd64: verified** |

## Видовая панель

Используются `cox1`, `ITS`, `ypt1` и `β-tub`: 29 версионированных GenBank-референсов из семи групп, включая *P. viticola*, родственные ложные мучнистые росы, *Phytophthora infestans* и *Botrytis cinerea*. Последовательность *Vitis vinifera* `KF544886.1` служит контролем матрицы.

Для `P_VITICOLA_RESEARCH_PASS` все четыре локуса должны согласованно поддержать *P. viticola*: минимум 10 голосов, доля победителя ≥0.60 и отрыв ≥0.20. Недостаток данных даёт `NO-CALL`; смесь или конфликт — `SPECIES_REVIEW_REQUIRED`. При неподдержанном виде маркеры закрываются в `NO-CALL`. Записи разных клад *P. viticola* не используются для автоматического вызова клады.

Режим `cytb_amplicon` не оценивает видовую панель и CesA3: они получают `NOT_ASSESSED_AMPLICON`.

## Маркеры

| Ген | Маркеры | Область исследования |
| :--- | :--- | :--- |
| **cytb** | S34L; F129L TTA/TTG/CTT; G143A; L201S | QoI, QiI и QoSI-ассоциированные аллели |
| **cytb** | E203-DE-V204 (+GATGAG); E203-VE-V204 (+GTAGAG) | Точные 6 bp-вставки, ассоциированные с ответом на циазофамид |
| **CesA3** | G1105S (AGC), G1105V (GTC), G1105W (TGG) | CAA-ассоциированные аллели; W требует двух замен в одном кодоне |

cytb использует `DQ459459.1`, CDS `819..1973`, белок `ABF29492.1`. CesA3 использует `GQ258975.1`, CDS `join(1..143,244..3550)`, фазы `0,1`, белок `ADD84672.1`. Нумерация не переносится из других видов.

Учитываются только полные кодоны в одном риде при MAPQ ≥20 и BaseQ ≥10. Нужны минимум 30 кодонов. ALT требует ≥10 точных наблюдений и долю ≥0.80; MIX определяется по поддержанным полным кодонам при доле ≥0.20. Неполные риды сохраняются в QC, но сами не создают MIX. Другой кодон даёт OTHER, недостаток данных — NO-CALL.

Вставки требуют точного CIGAR и фланков ≥20 п.н. В повторяющемся участке закреплены два последовательностно эквивалентных представления; посторонняя вставка даёт OTHER, а не подгоняется под целевую.

**Это не EC50, не полевой фенотип и не рекомендация фунгицида.** REF/NOT_DETECTED не доказывают отсутствие аллеля.

## Проверка и открытые данные

* **RefCheck 0.3.0 встроен в каждый DAG: PASS, 60 проверок, 0 mismatch, 0 not_found.** Намеренно неверный G143A с `TTT/F` вместо `GGT/G` отклоняется с кодом 1.
* Два WGS и два ампликонных DAG с read-only входом проверяют 32 WGS-сценария, 726 состояний и 202 побайтово совпадающих файла.
* Контроли включают все аллели, двухбазовый G1105W, связанные и независые замены, обе вставки и их смесь, постороннюю вставку, частичную структуру, низкую глубину, матрицу винограда и родственные виды.
* G1105W и вставки проверяются отдельными read-level контролями, а не выдаются за проверки RefCheck.

Пять реальных ONT-ампликонов из PRJNA892502 прогнаны без изменения порогов. CONI-P6 дал **G143A ALT, AF 0.908207** при опубликованных 94%; CONI-P2 остался отрицательным. Для CONI-P1/P5/P9 строгий DE exact-CIGAR дал AF 0.138519/0.220959/0.254286 против 48%/81%/95% по BLAST в источнике. Это занижение на старых ONT-ридах явно фиксируется; количественная согласованность не заявляется.

Реальный WGS Pv4135 (`SRR21604463`, 13 616 446 объединённых ридов ×150 п.н.) получил `SPECIES_REVIEW_REQUIRED` из-за `ITS AMBIGUOUS`; все маркеры и вставки закрыты в NO-CALL. Это контроль видового конфликта, не доказательство отсутствия аллелей. SHA256 входов и полные результаты сохранены в `plasmopara_viticola/public_controls.json`.

## Код и первоисточники

* [Репозиторий OnSiteSeq Agro](https://gitverse.ru/onsiteseq/onsiteseq_agro)
* [Chen 2007 — cytb и QoI](https://pubmed.ncbi.nlm.nih.gov/17586672/)
* [Cherrad 2023 — cytb, вставки и открытые ONT-данные](https://pmc.ncbi.nlm.nih.gov/articles/PMC9851517/)
* [Blum 2010 — CesA3 и CAA](https://pubmed.ncbi.nlm.nih.gov/20226261/)
* [ddPCR 2024 — CesA3 G1105S/V/W](https://pmc.ncbi.nlm.nih.gov/articles/PMC11592065/)
* [Heger 2025 — ограничения интерпретации клад](https://pubmed.ncbi.nlm.nih.gov/40153275/)
* [DQ459459.1](https://www.ncbi.nlm.nih.gov/nuccore/DQ459459.1) · [GQ258975.1](https://www.ncbi.nlm.nih.gov/nuccore/GQ258975.1)
