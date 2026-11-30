---
layout: page
title: OnSiteSeq Agro — агро-версия ПАК
permalink: /agro/
---

<div class="product-header" style="text-align: center; margin-bottom: 2rem;">
  <img src="/assets/images/logo/icon_phytophthora.svg" alt="OnSiteSeq Agro" style="max-height: 120px; margin-bottom: 1rem;">
  <h1>OnSiteSeq Agro</h1>
  <p style="font-size: 1.2em; color: #555;">Агро-конфигурация автономного ПАК OnSiteSeq Edge — от образца растения или материала переносчика до исследовательского отчёта на месте отбора</p>
</div>

---

## Описание

**OnSiteSeq Agro** — специализированная конфигурация существующего OnSiteSeq Edge для сельскохозяйственных исследований. Аппаратная часть остаётся общей: секвенатор «Нанопорус», Nvidia Jetson AGX, сенсорный Cockpit Edge, локальное хранилище и термопринтер. Меняются набор анализов, протоколы пробоподготовки и содержимое отчёта агронома.

Это не один универсальный тест «на всё». Для каждого возбудителя создаётся отдельный **пакет знаний**: таксономическая область, референсы и их контрольные суммы, целевые локусы, плоидность, пороги покрытия и доли аллеля, маркеры с первоисточниками, положительные и отрицательные контроли. Общий движок исполнения не подменяет валидацию конкретного патогена.

**Статус — RUO. Только для научных исследований. Не для диагностики и не для автоматического назначения обработок.**

## Доступность

| Компонент | Текущее состояние |
| :--- | :--- |
| **Каталог OnSiteSeq Agro 0.2.1** | Схема, валидатор и офлайн-отчёт о составе каталога |
| **Пирикуляриоз риса на Edge** | Реализован исследовательский пайплайн; есть демонстрационный прогон на ПАК |
| **Фитофтороз** | **[CAPS-2026-00043](https://caps.onsiteseq.io/CAPS-2026-00043), active, cloud-amd64: verified**; ARM64/Jetson ещё не собран |
| **Другие патогены** | В научной проработке или запланированы; готовые капсулы не заявляются |
| **Cockpit Desktop** | В разработке |
| **OnSiteSeq Caps (AMD64)** | Рис [CAPS-2026-00016](https://caps.onsiteseq.io/CAPS-2026-00016) и фитофтороз [CAPS-2026-00043](https://caps.onsiteseq.io/CAPS-2026-00043); остальные направления не опубликованы |

## Каталог направлений

| Направление | Возбудитель / область | Статус | Задача |
| :--- | :--- | :--- | :--- |
| [Пирикуляриоз риса](/magnaporthe/) | *Magnaporthe oryzae* | **Реализовано для RUO**, валидация продолжается | [CAPS-142](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-142/), [ML-3](https://tasks.onsiteseq.io/onsiteseq/browse/ML-3/), [ML-4](https://tasks.onsiteseq.io/onsiteseq/browse/ML-4/), [ML-5](https://tasks.onsiteseq.io/onsiteseq/browse/ML-5/), [ML-6](https://tasks.onsiteseq.io/onsiteseq/browse/ML-6/) |
| [Фитофтороз](/phytophthora-infestans/) | *Phytophthora infestans* | **[CAPS-2026-00043](https://caps.onsiteseq.io/CAPS-2026-00043), active, cloud-amd64: verified**; Jetson ARM64 не собран | [CAPS-143](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-143/) |
| [Корневая гниль сои](/phytophthora-sojae/) | *Phytophthora sojae* | Запланировано | [CAPS-144](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-144/) |
| [Фузариозное увядание](/fusarium-oxysporum/) | Комплекс *Fusarium oxysporum* | Запланировано | [CAPS-145](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-145/) |
| [Фузариоз колоса](/fusarium-graminearum/) | Комплекс *Fusarium graminearum* | Запланировано | [CAPS-146](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-146/) |
| [Ранний ожог](/alternaria-solani/) | *Alternaria solani* | Запланировано | [CAPS-147](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-147/) |
| [Серая гниль](/botrytis-cinerea/) | *Botrytis cinerea* | RUO-прототип реализован; локальные проверки пройдены; offline Docker, Edge и Cloud не заявляются | [CAPS-66](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-66/), [CAPS-129](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-129/) |
| [Питиозные гнили](/pythium/) | Целевые виды *Pythium* задаются отдельно | Запланировано | [CAPS-148](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-148/) |
| [Милдью винограда](/plasmopara-viticola/) | *Plasmopara viticola* | Запланировано | [CAPS-149](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-149/) |
| [Ложная мучнистая роса подсолнечника и лука](/peronospora/) | *Plasmopara halstedii* и *Peronospora destructor* | Два раздельных пакета запланированы | [CAPS-150](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-150/) |
| [Африканская чума свиней](/asfv/) | ASFV; открытые и синтетические данные на первом этапе | Исследовательская капсула запланирована | [CAPS-151](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-151/) |
| [Хуанлунбин цитрусовых](/hlb/) | CLas / CLaf / CLam | Запланировано | [CAPS-152](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-152/) |

## Архитектура

1. **Вход** — `data/raw/SRA/<образец>.fastq.gz`; проверка целостности и качества до интерпретации.
2. **Выбор пакета** — культура, материал и целевой возбудитель фиксируются до запуска. Пакет определяет, возможен ли ответ о виде, расе, хемотипе или маркере устойчивости.
3. **Анализ** — таргетный вызов вариантов, метагеномная идентификация или вирусный консенсус выбираются по задаче; модель и режим плоидности не переносятся между организмами автоматически.
4. **Интерпретация** — только проверенные для данного вида маркеры. При недостаточном покрытии или неоднозначности выдаётся `NO-CALL` / «не определено», а не «чувствителен».
5. **Результат** — машиночитаемый JSON и HTML в `results/archive/`, с указанием версий пакета, референсов, ограничений и QC; на Edge возможна печать исследовательского отчёта.
6. **Автономность** — сеть во время анализа не требуется; текущий профиль Edge ограничен четырьмя вычислительными потоками.

## Научные ворота для каждой новой капсулы

- референс и каждая позиция маркера проверены против последовательности через RefCheck;
- есть первоисточник именно для целевого организма, а не перенос с другого рода или вида;
- родственные виды, нецелевые патогены и растительная матрица включены в отрицательные контроли;
- генетический хемотип не выдаётся за измеренную концентрацию микотоксина;
- синтетические данные не выдаются за независимую полевую валидацию;
- офлайн-smoke пройден на x86; для заявления доступности на Edge дополнительно обязателен ARM64-прогон на целевом Jetson;
- до валидации отчёт не содержит рекомендации конкретного фунгицидного или ветеринарного вмешательства.

## Порядок развития

1. **Общий каталог и контракт** — выполнено в [CAPS-142](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-142/).
2. **Фитофтороз** — AMD64-капсула CAPS-2026-00043 опубликована в [CAPS-143](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-143/); ARM64/Jetson остаётся отдельным платформенным шагом.
3. **Серая гниль** — RUO-прототип [CAPS-66](https://tasks.onsiteseq.io/onsiteseq/browse/CAPS-66/) реализован и проверен локально; RefCheck CAPS-129 выполнен. До offline Docker-проверки капсула не регистрируется, статус Edge/Cloud не заявляется. Далее — Fusarium/Alternaria, оомицеты и Liberibacter; ASFV идёт отдельным ветеринарным RUO-контуром.
4. **Допуск в Agro** — только после проверки пакета знаний, контролей, офлайн-запуска и обновления статуса в каталоге и на этой странице.

Исходный код и машиночитаемый каталог: [gitverse.ru/onsiteseq/onsiteseq_agro](https://gitverse.ru/onsiteseq/onsiteseq_agro).
