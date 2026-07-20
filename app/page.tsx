import DealCalculator from "./components/DealCalculator";
import LeadForm from "./components/LeadForm";

const guaranteeTypes = [
  {
    number: "01",
    title: "На участие в закупке",
    text: "Для обеспечения заявки и подтверждения намерения участвовать в процедуре.",
    tag: "Участие",
  },
  {
    number: "02",
    title: "На исполнение контракта",
    text: "Для победителя закупки перед подписанием государственного или коммерческого контракта.",
    tag: "Исполнение",
  },
  {
    number: "03",
    title: "На возврат аванса",
    text: "Если условия контракта предусматривают авансирование со стороны заказчика.",
    tag: "Аванс",
  },
  {
    number: "04",
    title: "На гарантийные обязательства",
    text: "Для обязательств поставщика после выполнения основной части контракта.",
    tag: "Гарантийный срок",
  },
  {
    number: "05",
    title: "Для коммерческого договора",
    text: "С учётом формы заказчика, условий договора и требований выбранного банка.",
    tag: "Коммерция",
  },
];

const stages = [
  {
    title: "Параметры сделки",
    text: "Фиксируем вид гарантии, сумму, срок, закон и требования заказчика.",
  },
  {
    title: "Предварительная проверка",
    text: "Смотрим исходные данные и заранее отмечаем возможные ограничения.",
  },
  {
    title: "Варианты банков",
    text: "Сравниваем доступные условия в одном формате — без разрозненной переписки.",
  },
  {
    title: "Согласование и выпуск",
    text: "Помогаем с документами, проверяем проект и сопровождаем заявку до результата.",
  },
];

const difficultCases = [
  "Уже был отказ банка",
  "Компания работает недавно",
  "Мало опыта по похожим контрактам",
  "Заказчик требует свою форму",
  "Есть финансовые или юридические ограничения",
  "Срок подачи уже близко",
];

const faq = [
  {
    question: "Сколько стоит банковская гарантия?",
    answer:
      "Комиссию рассчитывает банк индивидуально. На стоимость влияют сумма, срок, вид гарантии, условия контракта и показатели компании. Предварительную оценку можно получить до подачи полного комплекта документов.",
  },
  {
    question: "Сколько занимает оформление?",
    answer:
      "Срок зависит от параметров сделки, готовности документов и регламента выбранного банка. После первичной проверки можно определить реалистичный маршрут именно для вашей заявки.",
  },
  {
    question: "Нужно ли открывать расчётный счёт в банке?",
    answer:
      "Не всегда. Требования различаются, поэтому это условие проверяется до выбора предложения и подачи заявки.",
  },
  {
    question: "Потребуются залог или поручительство?",
    answer:
      "Это определяет банк с учётом суммы, срока и состояния компании. Если обеспечение необходимо, это будет известно до согласования варианта.",
  },
  {
    question: "Что делать, если один банк уже отказал?",
    answer:
      "Отказ одного банка не всегда закрывает задачу. Сначала важно понять причину: она может быть связана с документами, параметрами сделки или требованиями конкретного банка.",
  },
  {
    question: "Можно ли согласовать форму заказчика?",
    answer:
      "Банк может рассматривать правки до выпуска. Возможность согласования зависит от текста формы и внутренних правил банка, поэтому документ лучше проверить заранее.",
  },
  {
    question: "Кто принимает итоговое решение?",
    answer:
      "Решение о выдаче гарантии, составе документов и размере комиссии всегда принимает банк. Мы помогаем подготовить и провести заявку по понятному маршруту.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="ТЕНДЕРИО — на главную">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>ТЕНДЕРИО</span>
          </a>

          <nav className="main-nav" aria-label="Основная навигация">
            <a href="#types">Виды гарантий</a>
            <a href="#process">Как всё проходит</a>
            <a href="#cases">Сложные случаи</a>
            <a href="#faq">Вопросы</a>
          </nav>

          <a className="button button-small button-header" href="#request">
            Получить расчёт
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-grid-pattern" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-on-dark">
                44-ФЗ · 223-ФЗ · 615-ПП · коммерческие договоры
              </p>
              <h1>Банковская гарантия — все этапы под контролем</h1>
              <p className="hero-lead">
                Соберём параметры сделки, проверим требования и сопроводим оформление.
                Один понятный процесс вместо переписки с разными банками.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#request">
                  Получить расчёт
                  <span aria-hidden="true">→</span>
                </a>
                <a className="button button-ghost" href="#process">
                  Посмотреть процесс
                </a>
              </div>

              <ul className="hero-points" aria-label="Ключевые особенности">
                <li>
                  <span className="check" aria-hidden="true">✓</span>
                  Дистанционное оформление
                </li>
                <li>
                  <span className="check" aria-hidden="true">✓</span>
                  Проверка условий до выпуска
                </li>
                <li>
                  <span className="check" aria-hidden="true">✓</span>
                  Итоговое решение принимает банк
                </li>
              </ul>
            </div>

            <DealCalculator />
          </div>
        </section>

        <section className="essentials" aria-label="Суть сервиса">
          <div className="shell essentials-grid">
            <p>Подбор по параметрам вашей сделки</p>
            <p>Сопровождение до выпуска</p>
            <p>Проверка проекта гарантии</p>
            <p>Комиссия оплачивается по счёту банка</p>
          </div>
        </section>

        <section className="section section-soft" id="capabilities">
          <div className="shell">
            <div className="section-heading split-heading">
              <div>
                <p className="eyebrow">Пульт сделки</p>
                <h2>Всё по гарантии — в одном процессе</h2>
              </div>
              <p>
                На каждом этапе видно, что уже проверено, какой шаг следующий и что
                потребуется от вас.
              </p>
            </div>

            <div className="control-board">
              <div className="deal-state">
                <div className="deal-state-head">
                  <div>
                    <span className="panel-kicker">Состояние заявки</span>
                    <h3>Исполнение контракта</h3>
                  </div>
                  <span className="status-pill">
                    <span aria-hidden="true" /> Проверка
                  </span>
                </div>

                <div className="deal-progress" aria-label="Пример этапов заявки">
                  <div className="progress-line" aria-hidden="true">
                    <span />
                  </div>
                  <div className="progress-labels">
                    <span className="is-done">Параметры</span>
                    <span className="is-current">Проверка</span>
                    <span>Варианты</span>
                    <span>Выпуск</span>
                  </div>
                </div>

                <dl className="deal-details">
                  <div>
                    <dt>Основание</dt>
                    <dd>44-ФЗ</dd>
                  </div>
                  <div>
                    <dt>Документация</dt>
                    <dd className="detail-ready">Проверена</dd>
                  </div>
                  <div>
                    <dt>Следующий шаг</dt>
                    <dd>Сравнить условия</dd>
                  </div>
                </dl>
                <p className="board-note">
                  Параметры, документы и комментарии по заявке собраны в одном месте.
                  Без повторной передачи одних и тех же данных.
                </p>
              </div>

              <div className="stage-list">
                {stages.map((stage, index) => (
                  <article className="stage-card" key={stage.title}>
                    <span className="stage-number">0{index + 1}</span>
                    <div>
                      <h3>{stage.title}</h3>
                      <p>{stage.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="types">
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">Виды гарантий</p>
              <h2>Гарантия под конкретную задачу</h2>
              <p>
                Параметры определяются документацией закупки или условиями договора —
                до обращения в банк.
              </p>
            </div>

            <div className="type-grid">
              {guaranteeTypes.map((item, index) => (
                <article
                  className={`type-card${index === 0 ? " type-card-featured" : ""}`}
                  key={item.title}
                >
                  <div className="card-topline">
                    <span>{item.number}</span>
                    <span className="card-tag">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <a href="#request" aria-label={`Рассчитать: ${item.title}`}>
                    Рассчитать <span aria-hidden="true">→</span>
                  </a>
                </article>
              ))}
              <aside className="type-help">
                <p className="panel-kicker">Не уверены в виде гарантии?</p>
                <h3>Начните с номера закупки или проекта договора</h3>
                <p>Проверим требования и поможем определить параметры для расчёта.</p>
                <a className="text-link" href="#request">
                  Передать задачу <span aria-hidden="true">→</span>
                </a>
              </aside>
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="shell">
            <div className="section-heading section-heading-light">
              <p className="eyebrow eyebrow-on-dark">Как всё проходит</p>
              <h2>От параметров сделки до готовой гарантии</h2>
              <p>
                Четыре прозрачных шага. На каждом этапе понятно, что уже сделано и
                что требуется от вас.
              </p>
            </div>

            <ol className="process-list">
              <li>
                <span>01</span>
                <h3>Передаёте исходные данные</h3>
                <p>ИНН, сумма, срок и номер закупки или проект договора.</p>
              </li>
              <li>
                <span>02</span>
                <h3>Получаете предварительную оценку</h3>
                <p>Проверяем задачу, ограничения и состав документов.</p>
              </li>
              <li>
                <span>03</span>
                <h3>Сравниваете варианты</h3>
                <p>Стоимость, требования и важные условия — в одном формате.</p>
              </li>
              <li>
                <span>04</span>
                <h3>Согласовываем выпуск</h3>
                <p>Передаём документы, проверяем проект и сопровождаем заявку.</p>
              </li>
            </ol>

            <div className="process-footnote">
              <span className="info-mark" aria-hidden="true">i</span>
              Срок оформления зависит от параметров гарантии, полноты документов и
              регламента банка. Реалистичный ориентир определяется после проверки.
            </div>
          </div>
        </section>

        <section className="section section-soft" id="cases">
          <div className="shell complex-layout">
            <div className="complex-copy">
              <p className="eyebrow">Нестандартная ситуация</p>
              <h2>Не подаём заявку наугад</h2>
              <p>
                Сначала оцениваем ограничения, затем предлагаем возможный маршрут.
                Если условия банков пока не подходят — говорим об этом прямо.
              </p>
              <a className="button button-dark" href="#request">
                Разобрать ситуацию <span aria-hidden="true">→</span>
              </a>
              <small>Первичная оценка не обязывает подавать заявку.</small>
            </div>

            <div className="case-grid">
              {difficultCases.map((item, index) => (
                <article className="case-card" key={item}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{item}</h3>
                  <p>Разберём факторы риска и определим, какие действия имеют смысл.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section payment-section">
          <div className="shell payment-layout">
            <div className="payment-copy">
              <p className="eyebrow">Понятная оплата</p>
              <h2>Комиссия — по счёту выбранного банка</h2>
              <p>
                После согласования условий банк выставляет счёт. В нём указаны сумма,
                реквизиты и назначение платежа. Саму банковскую гарантию выпускает банк.
              </p>
              <ul className="plain-checks">
                <li><span aria-hidden="true">✓</span> Условия известны до оплаты</li>
                <li><span aria-hidden="true">✓</span> Проект проверяется до выпуска</li>
                <li><span aria-hidden="true">✓</span> Итоговые документы передаёт банк</li>
              </ul>
            </div>

            <div className="payment-diagram" aria-label="Схема процесса оплаты и выпуска">
              <div className="diagram-row">
                <span className="diagram-node diagram-node-primary">Вы</span>
                <span className="diagram-arrow">Оплата комиссии <b>→</b></span>
                <span className="diagram-node">Банк</span>
              </div>
              <div className="diagram-divider" />
              <div className="diagram-row diagram-row-reverse">
                <span className="diagram-node diagram-node-primary">Вы</span>
                <span className="diagram-arrow"><b>←</b> Выпуск гарантии</span>
                <span className="diagram-node">Банк</span>
              </div>
              <div className="diagram-service">
                <span className="brand-mark brand-mark-small" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <p><strong>ТЕНДЕРИО</strong> проверяет, подаёт и сопровождает заявку</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="shell faq-layout">
            <div className="faq-heading">
              <p className="eyebrow">Вопросы и ответы</p>
              <h2>Коротко о главном</h2>
              <p>Без мелкого шрифта и обещаний, которые зависят от решения банка.</p>
              <a className="text-link" href="#request">
                Задать свой вопрос <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="faq-list">
              {faq.map((item, index) => (
                <details className="faq-item" key={item.question} open={index === 0}>
                  <summary>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="request-section" id="request">
          <div className="shell request-layout">
            <div className="request-copy">
              <p className="eyebrow eyebrow-on-dark">Начнём с параметров сделки</p>
              <h2>Рассчитайте гарантию по вашей закупке</h2>
              <p>
                Для предварительной оценки достаточно нескольких исходных данных.
                Точный список документов зависит от выбранного банка.
              </p>
              <dl className="request-needs">
                <div><dt>01</dt><dd>ИНН организации или ИП</dd></div>
                <div><dt>02</dt><dd>Номер закупки или проект договора</dd></div>
                <div><dt>03</dt><dd>Сумма и срок гарантии</dd></div>
              </dl>
            </div>

            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="site-footer" id="privacy">
        <div className="shell footer-top">
          <a className="brand brand-footer" href="#top" aria-label="ТЕНДЕРИО — наверх">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>ТЕНДЕРИО</span>
          </a>
          <p>Банковские гарантии для бизнеса.</p>
          <nav aria-label="Навигация в подвале">
            <a href="#types">Виды гарантий</a>
            <a href="#process">Как всё проходит</a>
            <a href="#cases">Сложные случаи</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
        <div className="shell footer-legal">
          <p>
            Информация на сайте не является публичной офертой. Сервис не является
            кредитной организацией и не выпускает банковские гарантии. Решение о выдаче,
            размере комиссии и составе документов принимает банк.
          </p>
          <p>
            Персональные данные из формы используются только для обработки запроса и
            уточнения параметров заявки.
          </p>
        </div>
      </footer>
    </>
  );
}
