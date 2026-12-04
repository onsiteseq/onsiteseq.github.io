---
layout: page
title: OnSiteSeq Agro — Фитофтороз (Phytophthora infestans)
permalink: /phytophthora-infestans/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_phytophthora_infestans.svg" alt="Phytophthora infestans" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Фитофтороз (поздний ожог) — Phytophthora infestans</h1>
  <p style="font-size: 1.2em; color: #555;">Исследовательская панель прямого генотипирования CesA3 и RPA190 по нанопоровым FASTQ</p>
</div>

---

## Описание

*Phytophthora infestans* — оомицет, возбудитель фитофтороза картофеля и томата. Популяции различаются по клональным линиям, типам спаривания и плоидности. Поэтому панель измеряет **глубину и долю аллеля** в конкретных позициях, но не пытается оценить общегеномную плоидность по двум генам.

Первый пакет OnSiteSeq Agro реализован в [onsiteseq_agro](https://gitverse.ru/onsiteseq/onsiteseq_agro): `FASTQ → minimap2 → фильтр идентичности → samtools mpileup → JSON + HTML`. Модель Clair3 не используется, поэтому результат не зависит от гаплоидного предположения рисового пайплайна.

![Схема обработки FASTQ и ветвления статусов REF, ALT, MIX, OTHER, NO-CALL и REFERENCE_MISMATCH](/releases/agro-phytophthora/0.1.0/diagrams/flow.svg)

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`; химия секвенирования и модель базколлинга должны фиксироваться в метаданных исследования.
* **На выходе:** `results/summary.json` схемы `onsiteseq-step-summary/1`, пообразцовые `results/summary/`, `results/calls/` и исследовательский HTML в `results/archive/` с глубиной, AF, доказательностью маркера и ограничениями.

## Доступность продукта

| Платформа | Статус |
| :--- | :--- |
| **OnSiteSeq Cockpit Edge** | В разработке: ARM64-образ на Jetson ещё не собран |
| **OnSiteSeq Cockpit Desktop / исходный Snakemake** | RUO-прототип реализован |
| **OnSiteSeq Caps (AMD64)** | **[CAPS-2026-00043](https://caps.onsiteseq.io/CAPS-2026-00043), active, cloud-amd64: verified** |


## Маркеры панели 0.1.0

| Мишень | Маркер | Доказательность и интерпретация |
| :--- | :--- | :--- |
| **CesA3** | **G1105S** | Подтверждён у полевых CAA-резистентных *P. infestans*; независимо проверен методом ddPCR |
| **CesA3** | **G1105V, G1105A** | Подтверждены лабораторно; отчёт не заявляет их распространение в поле |
| **RPA190** | **Y382F** | Только маркер ассоциации с мефеноксам-невосприимчивостью, не самостоятельный диагностический тест |
| **Cytb / QoI** | Не включены | Нет переноса G143A/F129L с других патогенов без доказательств именно для *P. infestans* |
| **Клональная линия** | Не определяется | Линия не заменяет фенотип: внутри EU_43_A1 встречаются как устойчивые, так и чувствительные изоляты |

CAA-резистентность рецессивна. `ALT` или `MIX` сообщают об аллеле и его доле, но не назначают устойчивый фенотип без учёта чистоты изолята и зиготности. `REF` означает только «целевой аллель не обнаружен», а не «чувствителен». При глубине ниже 30× в позиции маркера выдаётся `NO-CALL`; при другом варианте — `OTHER`, при расхождении референса — `REFERENCE_MISMATCH`.

## Проверка координат

* `CesA3`: `EF563995.1`, изолят 88069, CDS 213..3641.
* `RPA190`: `PITG_03855`, белок `EEY66296.1`, CDS `DS028121.1:3688707..3694142` на минус-цепи.
* Для RPA190 сохранены plus-genome `T>A` (литературное `T1145A`) и coding `c.1145A>T`, `TAT→TTT`.
* **RefCheck: PASS, 32/32 проверки, 0 расхождений**, включая целостность CDS и трансляцию всех четырёх маркеров.

Независимые публичные сборки ONT + Illumina из `PRJNA592863`:

| Сборка | Изолят | CesA3 G1105 | RPA190 382 |
| :--- | :--- | :--- | :--- |
| `GCA_012552325.1` | KR_2_A2 | GGC / G | TTT / F |
| `GCA_012295175.1` | KR_1_A1 | GGC / G | TTT / F |

Это консенсусные аллели, а не глубина, AF или фенотип; фенотипов в метаданных нет.

## Первоисточники

* [Kaur et al., 2025 — PiCesA3 G1105S и CAA-резистентность](https://pmc.ncbi.nlm.nih.gov/articles/PMC12441776/)
* [Randall et al., 2014 — RPA190 и мефеноксам](https://pubmed.ncbi.nlm.nih.gov/24521429/)
* [Matson et al., 2015 — почему RPA190 недостаточен для диагностики чувствительности](https://pubmed.ncbi.nlm.nih.gov/26551315/)
* [Li et al., 2017 — изменение плоидности](https://pubmed.ncbi.nlm.nih.gov/27957885/)
* [FRAC](https://www.frac.info/) · [EUROBLIGHT](https://euroblight.net/) · [OnSiteSeq Agro](/agro/)

**RUO. Только для научных исследований. Не для диагностики и не для автоматического назначения обработок.**
