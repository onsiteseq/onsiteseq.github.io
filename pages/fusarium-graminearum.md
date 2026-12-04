---
layout: page
title: OnSiteSeq Agro — Фузариоз колоса (Fusarium graminearum)
permalink: /fusarium-graminearum/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_fusarium_graminearum.svg" alt="Fusarium graminearum" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>Фузариоз колоса — Fusarium graminearum</h1>
  <p style="font-size: 1.2em; color: #555;">Исследовательские маркеры TUB2/CYP51B, видовые баркоды и TRI-гаплотипы</p>
</div>

---

## Описание прототипа

*Fusarium graminearum* species complex (FGSC) включает близкие виды, поэтому один консервативный локус или отличие от единственного референса не доказывает вид и хемотип. В [onsiteseq_agro](https://gitverse.ru/onsiteseq/onsiteseq_agro) реализован отдельный RUO-прототип [CAPS-146](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-146/) с основным референсом PH-1 `GCF_000240135.3`.

* **На входе:** `data/raw/SRA/<образец>.fastq.gz`. По умолчанию используется `map-ont`; открытые контроли этой версии выполнены на Illumina WGS изолятов с `minimap_preset=sr`.
* **На выходе:** раздельные статусы вида, генетического хемотипа и аллелей устойчивости в JSON; HTML — в `results/archive/`.
* **Чего нет:** измерения DON/NIV/зеараленона, оценки заражённости партии, окончательной идентификации FGSC, доказательства фенотипа и рекомендации обработки.

**RUO. Только для научных исследований. Не для диагностики и не для автоматического назначения фунгицида.**

## Доступность продукта

| Платформа | Статус |
| :--- | :--- |
| **Исходный Snakemake** | RUO-прототип: 23 синтетических сценария и три открытых WGS проходят общий DAG |
| **AMD64 Docker** | Образ проверен на A4H и опубликован с закреплённым digest |
| **OnSiteSeq Cockpit Edge** | В разработке: ARM64-образ на Jetson не собран |
| **OnSiteSeq Cockpit Desktop** | В разработке |
| **OnSiteSeq Cloud / Caps** | **[CAPS-2026-00056](https://caps.onsiteseq.io/CAPS-2026-00056), active, cloud-amd64: verified** |

## Маркеры панели 0.1.0

| Мишень | Маркеры | Интерпретация |
| :--- | :--- | :--- |
| **FgTub2 / FGSG_06611** | F167Y, E198Q, E198L, E198K, F200Y | Исследовательские аллели устойчивости к карбендазиму |
| **FgCyp51B / FGSG_01000** | Y123H | Лабораторное снижение чувствительности к проклоразу |
| **FgCyp51B / FGSG_01000** | Y137H | Лабораторное снижение чувствительности к тебуконазолу |

CYP51B не обобщается на все азолы. Промоторные вставки, экспрессия и эффлюкс этой версией не оцениваются.

### Почему важен целый кодон

Для вызова нужны все три основания кодона **в одном риде**, минимум 30 полных кодонов при `MAPQ ≥ 10`, `BaseQ ≥ 13`. Поддержанный альтернативный кодон требует не менее 10 наблюдений и доли ≥0.80. Другой кодон или смесь получают `OTHER`, нехватка данных — `NO-CALL`, а не `REF`.

`E198L GAG→CTG` содержит две замены. Отдельный отрицательный контроль смешивает `CAG` и `GTG` на разных ридах: склеивание дало бы ложный `CTG`, а прототип правильно возвращает `OTHER`.

## Вид и генетический хемотип

Видовой контроль сравнивает `TEF1` и `RPB2` у шести групп: *F. graminearum*, *F. asiaticum*, *F. boothii*, *F. meridionale*, *F. culmorum* и *F. pseudograminearum*. Secondary alignments учитываются при голосовании. Недостаток голосов даёт `NO-CALL`, смесь или конфликт — `SPECIES_REVIEW_REQUIRED`; это не окончательная видовая идентификация.

Для TRI используются:

* 31 референс **TRI8** с порогами поддержки и отрыва гаплотипа;
* согласованное покрытие **TRI5** не менее 90%;
* для NIV — полные согласованные **TRI7/TRI13** изолята 88-1 `AF336365.2`.

Статусы `3ADON_CANDIDATE_RUO`, `15ADON_CANDIDATE_RUO`, `NIV_CANDIDATE_RUO` — генетические кандидаты, не химический анализ. Конфликт локусов даёт `CHEMOTYPE_REVIEW_REQUIRED`. NX-2 не включён.

## Проверка

* **RefCheck: PASS, 46 проверок, 0 mismatch, 0 not_found** для шести однобазовых маркеров и двух CDS; двухзаменный E198L проверяется отдельно. Намеренно неверный F168Y отклонён.
* Два полных verify-прогона проверяют 322 состояния маркеров, 7/7 положительных аллелей и 162 побайтно совпадающих файла при входе только для чтения.
* `SRR21529711` (FG3ADON_NA): TRI8 = 3ADON, TRI5 coverage 0.9965, итог `3ADON_CANDIDATE_RUO`.
* `SRR21620602` (FG3ADON): TRI8 = 3ADON, но TRI5 coverage 0.4965 и видовой NO-CALL; итог `CHEMOTYPE_REVIEW_REQUIRED`.
* `SRR21620600` (FG15ADON): TRI8 = 15ADON, TRI5 coverage 0.7970; итог `CHEMOTYPE_REVIEW_REQUIRED`, без снижения порога.
* Во всех трёх реальных WGS глубина маркерных кодонов 1–10 при требуемых 30: все маркеры устойчивости `NO-CALL`, а не `REF`.

Синтетические риды и Illumina-контроли не валидируют ONT, mNGS зерна/колоса, растительную матрицу, предел обнаружения или фенотипическую точность. Подробности — в [описании пайплайна](https://gitverse.ru/onsiteseq/onsiteseq_agro/src/branch/master/fusarium/README.md).

## Первоисточники

* [TUB2 и карбендазим](https://pmc.ncbi.nlm.nih.gov/articles/PMC5088611/)
* [CYP51B Y123H и проклораз](https://pubmed.ncbi.nlm.nih.gov/33399013/)
* [CYP51B Y137H и тебуконазол](https://pubmed.ncbi.nlm.nih.gov/29274114/)
* [Функциональные TRI8-гаплотипы](https://pubmed.ncbi.nlm.nih.gov/21216300/)
* [NIV TRI7/TRI13](https://pubmed.ncbi.nlm.nih.gov/11976083/)
* [PH-1 GCF_000240135.3](https://www.ncbi.nlm.nih.gov/datasets/genome/GCF_000240135.3/)
