"use client";

import { type CSSProperties, useMemo, useState } from "react";

type ConceptId = "control" | "route" | "expert";
type GuaranteeType = "Исполнение" | "Участие" | "Возврат аванса";

const concepts: Array<{ id: ConceptId; index: string; title: string }> = [
  { id: "control", index: "01", title: "Пульт сделки" },
  { id: "route", index: "02", title: "Маршрут" },
  { id: "expert", index: "03", title: "Эксперт" },
];

function formatMillions(value: number) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

function ConceptSwitcher({
  active,
  onChange,
}: {
  active: ConceptId;
  onChange: (id: ConceptId) => void;
}) {
  return (
    <div className="concept-switcher" aria-label="Выбор варианта первого экрана">
      <div className="switcher-brand" aria-hidden="true">
        <span>HERO</span>
        <i>LAB</i>
      </div>
      <div className="switcher-options" role="group" aria-label="Три концепции">
        {concepts.map((concept) => (
          <button
            type="button"
            key={concept.id}
            className={active === concept.id ? "is-active" : ""}
            aria-pressed={active === concept.id}
            onClick={() => onChange(concept.id)}
          >
            <span>{concept.index}</span>
            <strong>{concept.title}</strong>
          </button>
        ))}
      </div>
      <span className="switcher-note">3 направления · HERO</span>
    </div>
  );
}

function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <a className={`brand-mark${inverse ? " inverse" : ""}`} href="#top" aria-label="Тендерио, на главную">
      <span className="brand-symbol" aria-hidden="true">
        <i />
        <i />
      </span>
      <strong>ТЕНДЕРИО</strong>
    </a>
  );
}

function ControlHero() {
  const [amount, setAmount] = useState(25);
  const [term, setTerm] = useState(12);
  const [guaranteeType, setGuaranteeType] = useState<GuaranteeType>("Исполнение");
  const [checked, setChecked] = useState(false);

  return (
    <section className="hero hero-control" aria-labelledby="control-title">
      <div className="control-grid" aria-hidden="true" />
      <header className="hero-header control-header">
        <BrandMark inverse />
        <nav aria-label="Основная навигация">
          <a href="#scenario">Продукты</a>
          <a href="#control-proof">Процесс</a>
          <a href="#control-proof">О сервисе</a>
        </nav>
        <button type="button" className="header-action" onClick={() => setChecked(true)}>
          Обсудить задачу <span aria-hidden="true">↗</span>
        </button>
      </header>

      <div className="control-content">
        <div className="control-copy hero-enter">
          <p className="eyebrow mint-eyebrow">
            <span aria-hidden="true" /> Банковские гарантии для бизнеса
          </p>
          <h1 id="control-title">
            Условия гарантии —
            <em>до отправки заявки.</em>
          </h1>
          <p className="lead">
            Соберите параметры сделки в одном окне. Мы проверим сценарий,
            обозначим риски и предложим понятный следующий шаг.
          </p>
          <div className="hero-actions">
            <button type="button" className="primary-cta mint-cta" onClick={() => setChecked(true)}>
              Проверить сценарий <span aria-hidden="true">→</span>
            </button>
            <a className="text-link light-link" href="#scenario">
              Что потребуется <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="trust-row" id="control-proof">
            <span>44-ФЗ</span>
            <span>223-ФЗ</span>
            <span>615-ПП</span>
            <p>Финальное решение принимает банк</p>
          </div>
        </div>

        <div className="deal-console hero-enter-delay" id="scenario">
          <div className="console-topline">
            <div>
              <span>Сценарий сделки</span>
              <strong>Предварительная проверка</strong>
            </div>
            <span className="live-chip"><i /> интерактивный пример</span>
          </div>

          <div className="console-section">
            <div className="field-heading">
              <label htmlFor="amount">Сумма гарантии</label>
              <output htmlFor="amount">{formatMillions(amount)} млн ₽</output>
            </div>
            <input
              id="amount"
              className="range-input"
              type="range"
              min="1"
              max="100"
              value={amount}
              onChange={(event) => {
                setAmount(Number(event.target.value));
                setChecked(false);
              }}
            />
            <div className="range-scale" aria-hidden="true"><span>1 млн</span><span>100 млн</span></div>
          </div>

          <div className="console-pair">
            <div className="compact-field">
              <label htmlFor="term">Срок</label>
              <select
                id="term"
                value={term}
                onChange={(event) => {
                  setTerm(Number(event.target.value));
                  setChecked(false);
                }}
              >
                <option value="6">6 месяцев</option>
                <option value="12">12 месяцев</option>
                <option value="24">24 месяца</option>
                <option value="36">36 месяцев</option>
              </select>
            </div>
            <div className="compact-field">
              <span className="field-label">Закон</span>
              <strong>44-ФЗ</strong>
            </div>
          </div>

          <fieldset className="type-picker">
            <legend>Тип гарантии</legend>
            <div>
              {(["Исполнение", "Участие", "Возврат аванса"] as GuaranteeType[]).map((item) => (
                <button
                  type="button"
                  key={item}
                  className={guaranteeType === item ? "is-selected" : ""}
                  onClick={() => {
                    setGuaranteeType(item);
                    setChecked(false);
                  }}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <div className={`console-result${checked ? " is-ready" : ""}`} aria-live="polite">
            <div className="result-icon" aria-hidden="true">{checked ? "✓" : "→"}</div>
            <div>
              <span>{checked ? "Сценарий собран" : "Следующий шаг"}</span>
              <strong>
                {checked
                  ? `${guaranteeType} · ${formatMillions(amount)} млн ₽ · ${term} мес.`
                  : "Проверим компанию и параметры закупки"}
              </strong>
            </div>
            <button type="button" onClick={() => setChecked(true)} aria-label="Собрать сценарий сделки">
              {checked ? "Готово" : "Собрать"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

const routeStages = [
  {
    short: "Готовлю заявку",
    label: "Старт",
    title: "Начните с подходящего обеспечения",
    text: "Разберём требования закупки и подберём сценарий до подачи заявки.",
    cta: "Разобрать закупку",
  },
  {
    short: "Контракт выигран",
    label: "Контракт",
    title: "Закрепите победу без потери темпа",
    text: "Поможем пройти путь от решения заказчика до обеспечения исполнения.",
    cta: "Собрать обеспечение",
  },
  {
    short: "Исполняю контракт",
    label: "Исполнение",
    title: "Поддержите контракт финансированием",
    text: "Проверим доступные решения для исполнения и возврата аванса.",
    cta: "Обсудить финансирование",
  },
];

function RouteHero() {
  const [stage, setStage] = useState(1);
  const activeStage = routeStages[stage];
  const routeStyle = { "--route-progress": `${24 + stage * 34}%` } as CSSProperties;

  return (
    <section className="hero hero-route" aria-labelledby="route-title">
      <div className="route-orb orb-one" aria-hidden="true" />
      <div className="route-orb orb-two" aria-hidden="true" />
      <header className="hero-header route-header">
        <BrandMark />
        <p>Финансирование пути от заявки до исполнения</p>
        <button type="button" className="route-menu" aria-label="Открыть меню"><i /><i /></button>
      </header>

      <div className="route-content">
        <div className="route-top hero-enter">
          <p className="eyebrow blue-eyebrow">Не просто выдать гарантию</p>
          <h1 id="route-title">
            Тендер — это старт.
            <em>Контракт должен стать результатом.</em>
          </h1>
        </div>

        <div className="journey" style={routeStyle}>
          <div className="journey-line" aria-hidden="true"><i /></div>
          {[
            ["01", "Закупка"],
            ["02", "Заявка"],
            ["03", "Обеспечение"],
            ["04", "Контракт"],
          ].map(([number, label], index) => (
            <div className={`journey-step${index <= stage + 1 ? " is-passed" : ""}`} key={number}>
              <span>{number}</span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>

        <div className="route-bottom hero-enter-delay">
          <div className="stage-picker">
            <span>На каком вы этапе?</span>
            <div role="group" aria-label="Этап закупки">
              {routeStages.map((item, index) => (
                <button
                  type="button"
                  key={item.short}
                  className={stage === index ? "is-selected" : ""}
                  aria-pressed={stage === index}
                  onClick={() => setStage(index)}
                >
                  <i aria-hidden="true">0{index + 1}</i>{item.short}
                </button>
              ))}
            </div>
          </div>

          <div className="stage-answer" aria-live="polite">
            <p><span>{activeStage.label}</span> · 44-ФЗ / 223-ФЗ / 615-ПП</p>
            <h2>{activeStage.title}</h2>
            <div>
              <p>{activeStage.text}</p>
              <button type="button" className="primary-cta blue-cta">
                {activeStage.cta} <span aria-hidden="true">↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const expertScenarios = [
  {
    tab: "Новая гарантия",
    kicker: "Проверим до подачи",
    title: "Начать с чистого сценария",
    text: "Сверим параметры закупки, форму гарантии и базовые риски компании.",
    checks: ["Требования заказчика", "Параметры обеспечения", "Логика подачи в банк"],
  },
  {
    tab: "Сжатые сроки",
    kicker: "Сначала — критичный путь",
    title: "Не терять время на лишние шаги",
    text: "Отделим обязательное от второстепенного и обозначим реалистичный порядок действий.",
    checks: ["Крайний срок выдачи", "Готовность документов", "Риски формы заказчика"],
  },
  {
    tab: "Уже был отказ",
    kicker: "Разберём причину",
    title: "Не отправлять ту же заявку вслепую",
    text: "Проверим, что можно изменить, и честно скажем, если сценарий пока нерабочий.",
    checks: ["Причина отказа", "Стоп-факторы компании", "Альтернативный маршрут"],
  },
];

function ExpertHero() {
  const [scenario, setScenario] = useState(2);
  const [noteOpen, setNoteOpen] = useState(false);
  const activeScenario = expertScenarios[scenario];
  const caseLabel = useMemo(() => `Кейс 0${scenario + 1}`, [scenario]);

  return (
    <section className="hero hero-expert" aria-labelledby="expert-title">
      <div className="expert-grain" aria-hidden="true" />
      <header className="hero-header expert-header">
        <BrandMark />
        <nav aria-label="Основная навигация">
          <a href="#expert-case">Подход</a>
          <a href="#expert-case">Сложные случаи</a>
          <a href="#expert-case">Что проверяем</a>
        </nav>
        <button type="button" className="expert-contact" onClick={() => setNoteOpen(true)}>
          Связаться <span aria-hidden="true">↗</span>
        </button>
      </header>

      <div className="expert-content">
        <div className="expert-copy hero-enter">
          <p className="eyebrow coral-eyebrow">Персональный разбор заявки</p>
          <h1 id="expert-title">
            Сложная гарантия —
            <em>не повод терять контракт.</em>
          </h1>
          <p className="lead">
            Разберём требования закупки, заранее отметим риски и предложим
            реалистичный путь к выдаче — в том числе после отказа.
          </p>

          <div className="scenario-tabs" role="group" aria-label="Ситуация клиента">
            {expertScenarios.map((item, index) => (
              <button
                type="button"
                key={item.tab}
                className={scenario === index ? "is-selected" : ""}
                aria-pressed={scenario === index}
                onClick={() => {
                  setScenario(index);
                  setNoteOpen(false);
                }}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="hero-actions expert-actions">
            <button type="button" className="primary-cta coral-cta" onClick={() => setNoteOpen(true)}>
              Отправить на разбор <span aria-hidden="true">→</span>
            </button>
            <span>Конфиденциально · без массовой рассылки</span>
          </div>
        </div>

        <div className="expert-visual hero-enter-delay" id="expert-case">
          <div className="expert-card">
            <div className="expert-card-top">
              <span>{caseLabel}</span>
              <i>Разбор специалиста</i>
            </div>
            <div className="specialist-row">
              <div className="abstract-avatar" aria-hidden="true"><i /><i /><span>TG</span></div>
              <div>
                <span>Проектная команда</span>
                <strong>Экспертиза банковских гарантий</strong>
              </div>
            </div>
            <div className="case-note" aria-live="polite">
              <span>{activeScenario.kicker}</span>
              <h2>{activeScenario.title}</h2>
              <p>{activeScenario.text}</p>
            </div>
            <ul className="check-list">
              {activeScenario.checks.map((check, index) => (
                <li key={check}><span aria-hidden="true">0{index + 1}</span>{check}<i aria-hidden="true">✓</i></li>
              ))}
            </ul>
            <div className={`expert-note${noteOpen ? " is-open" : ""}`} aria-live="polite">
              <span aria-hidden="true">↳</span>
              <p>
                {noteOpen
                  ? "Заявка на разбор подготовлена. В рабочем сайте здесь откроется короткая форма."
                  : "Финальное решение всегда остаётся за банком — мы отвечаем за качество подготовки."}
              </p>
            </div>
          </div>
          <p className="margin-note"><span>01</span> Подача без лишних обещаний</p>
          <p className="margin-note second-note"><span>02</span> Риски до отправки в банк</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [active, setActive] = useState<ConceptId>("control");

  return (
    <main id="top" className={`concept-page theme-${active}`}>
      <ConceptSwitcher active={active} onChange={setActive} />
      <div className="concept-stage" key={active}>
        {active === "control" && <ControlHero />}
        {active === "route" && <RouteHero />}
        {active === "expert" && <ExpertHero />}
      </div>
    </main>
  );
}
