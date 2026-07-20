import DealCalculator from "./components/DealCalculator";
import LeadForm from "./components/LeadForm";

const controlPoints = [
  {
    title: "Решение на старте",
    text: "Проверяем ИНН, закупку и возможные ограничения до полного пакета документов.",
  },
  {
    title: "Подбор банка под задачу",
    text: "Сравниваем стоимость, требования и условия в одном формате.",
  },
  {
    title: "Помощь с документами",
    text: "Заранее замечаем, каких данных не хватает для подачи заявки.",
  },
  {
    title: "Сопровождение до выдачи",
    text: "Проверяем проект гарантии и ведём заявку до результата банка.",
  },
];

const guaranteeTypes = [
  {
    number: "01",
    title: "Участие в закупке",
    text: "Чтобы подать заявку и подтвердить намерение участвовать.",
    tag: "Обеспечение заявки",
  },
  {
    number: "02",
    title: "Исполнение контракта",
    text: "Чтобы подписать контракт после победы в закупке.",
    tag: "Исполнение",
  },
  {
    number: "03",
    title: "Возврат аванса",
    text: "Чтобы обеспечить обязательства по авансовому платежу.",
    tag: "Аванс",
  },
  {
    number: "04",
    title: "Гарантийные обязательства",
    text: "Чтобы закрыть период после выполнения работ или поставки.",
    tag: "Гарантийный период",
  },
  {
    number: "05",
    title: "Коммерческий договор",
    text: "По условиям договора и форме вашего заказчика.",
    tag: "Коммерческая гарантия",
  },
];

const processSteps = [
  {
    title: "Передайте параметры",
    text: "ИНН, сумма, срок и номер закупки или проект договора.",
  },
  {
    title: "Получите оценку",
    text: "Проверим задачу и возможные ограничения до полной подачи.",
  },
  {
    title: "Выберите условия",
    text: "Сравните доступные предложения банка в одном формате.",
  },
  {
    title: "После одобрения — выпуск",
    text: "После одобрения банк выставит счёт и выпустит документ.",
  },
];

const complexCases = [
  "Компания зарегистрирована недавно",
  "Нет опыта похожих контрактов",
  "Банк уже отказал",
  "Нужна форма заказчика",
  "Есть вопросы к отчётности",
  "До подачи осталось мало времени",
];

const faqs = [
  {
    question: "Сколько стоит банковская гарантия?",
    answer:
      "Стоимость рассчитывает банк. Она зависит от суммы, срока, вида гарантии, условий контракта и показателей компании. Предварительный расчёт можно получить до подачи полного пакета документов.",
  },
  {
    question: "Когда я узнаю предварительный результат?",
    answer:
      "После проверки ИНН и параметров сделки мы сообщим, какие варианты можно рассматривать и что потребуется дальше. Точный срок выпуска зависит от банка и готовности документов.",
  },
  {
    question: "Что делать после отказа банка?",
    answer:
      "Сначала нужно понять причину. Проверим документы, параметры сделки и требования банка, после чего предложим возможный маршрут без повторной подачи наугад.",
  },
  {
    question: "Нужны залог или расчётный счёт?",
    answer:
      "Это зависит от суммы, срока и требований конкретного банка. Проверим доступные варианты и сообщим об этих условиях до подачи заявки.",
  },
  {
    question: "Можно согласовать форму заказчика?",
    answer:
      "Банк может рассмотреть правки до выпуска. Форму лучше передать на проверку вместе с параметрами сделки, чтобы учесть требования заранее.",
  },
  {
    question: "Кто принимает итоговое решение?",
    answer:
      "Гарантию выпускает банк. Он определяет комиссию, состав документов и окончательные условия. Мы готовим заявку и сопровождаем процесс до результата.",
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

          <nav className="header-nav" aria-label="Основная навигация">
            <a href="#control">Как работаем</a>
            <a href="#guarantees">Виды гарантий</a>
            <a href="#process">Этапы</a>
            <a href="#faq">Вопросы</a>
          </nav>

          <a className="button button-small button-header" href="#apply">
            Получить предложение
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="shell hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">44-ФЗ · 223-ФЗ · 615-ПП · коммерческие договоры</p>
              <h1>Решение и расчёт до подачи документов</h1>
              <p className="hero-lead">
                Проверим задачу по ИНН, подберём банк и сопроводим оформление гарантии
                до выдачи. Документы и коммуникация — дистанционно.
              </p>

              <a className="button button-primary hero-cta" href="#calculator-title">
                Получить предложение <span aria-hidden="true">→</span>
              </a>

              <ul className="hero-benefits" aria-label="Преимущества">
                <li>
                  <span aria-hidden="true">✓</span>
                  Предварительная оценка по ИНН
                </li>
                <li>
                  <span aria-hidden="true">✓</span>
                  Оплата комиссии строго на счёт банка
                </li>
                <li>
                  <span aria-hidden="true">✓</span>
                  Проверка проекта до выпуска
                </li>
              </ul>
            </div>

            <DealCalculator />
          </div>

          <div className="shell hero-disclaimer">
            Предварительная оценка не является решением банка. Итоговые условия
            определяются после проверки документов.
          </div>
        </section>

        <section className="section control-section" id="control">
          <div className="shell section-intro section-intro-split">
            <div>
              <p className="section-label">Пульт сделки</p>
              <h2>Одна заявка вместо переписки с банками</h2>
            </div>
            <p className="section-lead">
              Параметры, документы, предложения и статус заявки собраны в одном
              процессе. Вы знаете, что уже сделано и что будет дальше.
            </p>
          </div>

          <div className="shell control-layout">
            <div className="control-points">
              {controlPoints.map((point, index) => (
                <article className="control-point" key={point.title}>
                  <span className="point-index">0{index + 1}</span>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="control-board" aria-label="Пример сопровождения заявки">
              <div className="board-topbar">
                <span className="board-title">Пример сопровождения</span>
                <span className="board-live"><i aria-hidden="true" /> Активный этап</span>
              </div>

              <div className="board-main">
                <aside className="deal-summary">
                  <span className="summary-label">Заявка</span>
                  <strong>Гарантия по 44-ФЗ</strong>
                  <dl>
                    <div>
                      <dt>ИНН</dt>
                      <dd>Проверен</dd>
                    </div>
                    <div>
                      <dt>Закупка</dt>
                      <dd>Добавлена</dd>
                    </div>
                    <div>
                      <dt>Форма</dt>
                      <dd>На проверке</dd>
                    </div>
                  </dl>
                </aside>

                <div className="deal-workspace">
                  <div className="status-route" aria-label="Этапы сопровождения">
                    <div className="route-item is-done">
                      <span>1</span>
                      <small>Проверка</small>
                    </div>
                    <div className="route-item is-current">
                      <span>2</span>
                      <small>Варианты</small>
                    </div>
                    <div className="route-item">
                      <span>3</span>
                      <small>Документы</small>
                    </div>
                    <div className="route-item">
                      <span>4</span>
                      <small>Выпуск</small>
                    </div>
                  </div>

                  <div className="criteria-card">
                    <div className="criteria-head">
                      <span>Что сравниваем</span>
                      <small>В одном формате</small>
                    </div>
                    {[
                      ["Стоимость", "Сопоставим"],
                      ["Требования", "Проверим"],
                      ["Форма заказчика", "Передадим банку"],
                      ["Состав документов", "Уточним"],
                    ].map(([label, status]) => (
                      <div className="criteria-row" key={label}>
                        <span>{label}</span>
                        <strong>{status}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="board-footer">
                <span>Один контакт на всех этапах</span>
                <strong>От проверки до выпуска</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section guarantees-section" id="guarantees">
          <div className="shell section-intro">
            <p className="section-label">Подбор по задаче</p>
            <h2>Гарантия под задачу, а не шаблон</h2>
            <p className="section-lead">
              Проверим требования закупки или договора и определим нужные параметры до
              обращения в банк.
            </p>
          </div>

          <div className="shell guarantee-grid">
            {guaranteeTypes.map((item) => (
              <article className="guarantee-card" key={item.title}>
                <div className="guarantee-card-top">
                  <span className="guarantee-number">{item.number}</span>
                  <span className="guarantee-tag">{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}

            <div className="guarantee-cta">
              <div>
                <span>Не знаете, какой вид нужен?</span>
                <strong>Определим по закупке или договору.</strong>
              </div>
              <a className="text-link" href="#apply">
                Обсудить задачу <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="shell section-intro section-intro-split">
            <div>
              <p className="section-label">Порядок работы</p>
              <h2>Четыре шага к выпуску гарантии</h2>
            </div>
            <p className="section-lead">
              Для старта достаточно ИНН и параметров сделки. Полный пакет собираем
              после предварительной проверки.
            </p>
          </div>

          <ol className="shell process-grid">
            {processSteps.map((step, index) => (
              <li className="process-card" key={step.title}>
                <span className="process-number">{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section cases-section" id="after-refusal">
          <div className="shell cases-layout">
            <div className="cases-copy">
              <p className="section-label">Помощь после отказа</p>
              <h2>Поможем, даже если банк уже отказал</h2>
              <p className="section-lead">
                Выясним причину отказа и скажем, какие варианты действительно можно
                рассматривать. Не будем подавать заявку наугад.
              </p>
              <a className="button button-primary" href="#apply">
                Проверить мою заявку <span aria-hidden="true">→</span>
              </a>
              <small>Без обязательств. Итоговое решение принимает банк.</small>
            </div>

            <div className="diagnostic-panel">
              <div className="diagnostic-head">
                <div>
                  <span>Предварительная проверка</span>
                  <strong>Что разберём до повторной подачи</strong>
                </div>
                <span className="diagnostic-badge">6 пунктов</span>
              </div>
              <ul>
                {complexCases.map((item, index) => (
                  <li key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{item}</strong>
                    <small>Проверим</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section payment-section" id="payment">
          <div className="shell payment-layout">
            <div className="payment-copy">
              <p className="section-label section-label-light">Безопасная оплата</p>
              <h2>Платите банку, не посреднику</h2>
              <p>
                Вы заранее видите стоимость и реквизиты. После одобрения оплачиваете
                комиссию напрямую банку — без перевода посреднику.
              </p>
            </div>

            <div className="payment-flow" aria-label="Порядок оплаты и выпуска">
              <div className="payment-node">
                <span>01</span>
                <strong>Вы выбираете условия</strong>
                <small>Стоимость известна до оплаты</small>
              </div>
              <i aria-hidden="true">→</i>
              <div className="payment-node">
                <span>02</span>
                <strong>Банк выставляет счёт</strong>
                <small>Оплата по реквизитам банка</small>
              </div>
              <i aria-hidden="true">→</i>
              <div className="payment-node">
                <span>03</span>
                <strong>Банк выпускает гарантию</strong>
                <small>Получаете готовый документ</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section documents-section" id="documents">
          <div className="shell documents-layout">
            <div className="section-intro">
              <p className="section-label">Быстрый старт</p>
              <h2>Для начала достаточно трёх вещей</h2>
              <p className="section-lead">
                Передайте основную информацию. Остальной список уточним под требования
                выбранного банка и вашей сделки.
              </p>
            </div>

            <div className="starter-list">
              <div>
                <span>01</span>
                <strong>ИНН компании или ИП</strong>
                <p>Для предварительной проверки.</p>
              </div>
              <div>
                <span>02</span>
                <strong>Закупка или договор</strong>
                <p>Номер закупки или проект документа.</p>
              </div>
              <div>
                <span>03</span>
                <strong>Сумма и срок</strong>
                <p>Параметры будущей гарантии.</p>
              </div>
            </div>
          </div>

          <div className="shell documents-more">
            <details>
              <summary>
                Какие документы могут понадобиться <span aria-hidden="true">+</span>
              </summary>
              <div className="document-columns">
                <ul>
                  <li>реквизиты компании или ИП;</li>
                  <li>ИНН и регистрационные данные;</li>
                  <li>паспорт руководителя или ИП;</li>
                  <li>бухгалтерская отчётность.</li>
                </ul>
                <ul>
                  <li>номер закупки;</li>
                  <li>проект контракта или договора;</li>
                  <li>протокол победителя, если он сформирован;</li>
                  <li>форма гарантии от заказчика, если она есть.</li>
                </ul>
              </div>
              <p>
                Точный состав зависит от заявителя, банка, суммы и условий сделки.
              </p>
            </details>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="shell faq-layout">
            <div className="faq-heading">
              <p className="section-label">До оформления</p>
              <h2>Коротко о главном</h2>
              <p className="section-lead">
                Если вашей ситуации нет в списке, передайте ИНН и вопрос в форме.
              </p>
              <a className="text-link" href="#apply">
                Задать свой вопрос <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="faq-list">
              {faqs.map((item, index) => (
                <details key={item.question} open={index === 0}>
                  <summary>
                    <span>{item.question}</span>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section final-section" id="apply">
          <div className="shell final-layout">
            <div className="final-copy">
              <p className="section-label section-label-light">Предварительный расчёт</p>
              <h2>Получите решение до подачи документов</h2>
              <p>
                Оставьте телефон и ИНН. Номер закупки укажите, если он уже известен.
              </p>
              <ul>
                <li>Проверим исходные данные</li>
                <li>Объясним возможный маршрут</li>
                <li>Скажем, что потребуется дальше</li>
              </ul>
            </div>

            <LeadForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="brand brand-footer" href="#top" aria-label="ТЕНДЕРИО — наверх">
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>ТЕНДЕРИО</span>
          </a>
          <p>Банковские гарантии для бизнеса</p>
          <p>Информация на сайте не является публичной офертой.</p>
        </div>
      </footer>
    </>
  );
}
