import LeadForm from "./components/LeadForm";
import RevealOnScroll from "./components/RevealOnScroll";

const primaryBenefits = [
  {
    index: "01",
    title: "Банк под конкретную закупку",
    text: "Учитываем закон, требования заказчика, сумму, срок и финансовые показатели компании.",
  },
  {
    index: "02",
    title: "Подача в подходящие банки",
    text: "Сравниваем доступные варианты и помогаем выбрать условия без лишней переписки.",
  },
  {
    index: "03",
    title: "Сопровождение до выдачи",
    text: "Проверяем документы и текст гарантии, остаёмся на связи до получения результата.",
  },
];

const secondaryBenefits = [
  "Дистанционно по всей России",
  "Без залога — когда это допускает банк",
  "Без открытия счёта — если доступно по заявке",
  "Помощь после отказа банка",
];

const guaranteeTypes = [
  {
    number: "01",
    title: "На участие в закупке",
    text: "Обеспечение заявки участника тендера или конкурса.",
  },
  {
    number: "02",
    title: "На исполнение контракта",
    text: "Обеспечение обязательств победителя перед заказчиком.",
  },
  {
    number: "03",
    title: "На возврат аванса",
    text: "Защита авансового платежа по условиям контракта.",
  },
  {
    number: "04",
    title: "На гарантийные обязательства",
    text: "Обеспечение обязательств на гарантийный период.",
  },
  {
    number: "05",
    title: "Для коммерческого контракта",
    text: "Гарантия по требованиям договора и форме заказчика.",
  },
];

const processSteps = [
  {
    title: "Обсуждаем задачу",
    text: "Уточняем требования закупки, условия контракта и желаемый срок.",
  },
  {
    title: "Проверяем документы",
    text: "Подсказываем, чего не хватает, и готовим заявку к рассмотрению.",
  },
  {
    title: "Подбираем банк",
    text: "Направляем заявку в подходящие банки и сравниваем условия.",
  },
  {
    title: "Согласовываем текст",
    text: "Сверяем проект гарантии с документацией закупки и требованиями заказчика.",
  },
  {
    title: "Сопровождаем выпуск",
    text: "Помогаем пройти оставшиеся этапы и получить готовую гарантию.",
  },
];

const refusalChecks = [
  "Подходит ли выбранный банк под вашу ситуацию",
  "Есть ли ошибки или недостающие документы",
  "Учтены ли требования заказчика к тексту",
  "В какие банки можно обратиться повторно",
  "Как подготовить новую подачу без действий наугад",
];

const documents = [
  "Реквизиты и регистрационные документы компании",
  "Документы руководителя",
  "Сведения о закупке или проект контракта",
  "Финансовые документы по запросу банка",
  "Дополнительные документы с учётом условий закупки",
];

const faqs = [
  {
    question: "Можно ли оформить гарантию после отказа?",
    answer:
      "Да, возможность повторной подачи зависит от причины отказа и требований других банков. Сначала проверим заявку и документы, затем предложим следующий вариант.",
  },
  {
    question: "Нужно ли открывать расчётный счёт в банке?",
    answer:
      "Требования различаются. Подберём доступные варианты с учётом вашей ситуации и заранее сообщим, если открытие счёта необходимо.",
  },
  {
    question: "Можно ли оформить гарантию дистанционно?",
    answer:
      "Обычно документы, согласование и выпуск можно пройти без посещения офиса. Если банку потребуется дополнительное действие, предупредим об этом до подачи.",
  },
  {
    question: "От чего зависит стоимость гарантии?",
    answer:
      "От суммы и срока гарантии, вида обеспечения, условий банка и финансовых показателей заявителя. Предварительный расчёт подготовим после короткой консультации.",
  },
  {
    question: "Как проверить, подходит ли текст заказчику?",
    answer:
      "До выпуска сверим проект гарантии с документацией закупки и требованиями контракта. Специальную форму заказчика лучше передать заранее.",
  },
  {
    question: "Кому оплачивается комиссия?",
    answer:
      "Комиссия за выдачу гарантии оплачивается напрямую на счёт банка после согласования условий.",
  },
];

function SectionMarker({ index, dark = false }: { index: string; dark?: boolean }) {
  return (
    <div className={`section-marker${dark ? " section-marker-dark" : ""}`} aria-hidden="true">
      <span>ГС / {index}</span>
      <i />
      <b />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <RevealOnScroll />
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="ГАРАНТ СИТИ — на главную">
            <span className="brand-symbol" aria-hidden="true">
              <i />
              <b />
            </span>
            <span className="brand-copy">
              <strong>ГАРАНТ СИТИ</strong>
              <small>Банковские гарантии</small>
            </span>
          </a>

          <nav className="header-nav" aria-label="Основная навигация">
            <a href="#guarantees">Виды гарантий</a>
            <a href="#process">Как оформить</a>
            <a href="#refusal">После отказа</a>
            <a href="#documents">Документы</a>
            <a href="#faq">Вопросы</a>
          </nav>

          <div className="header-actions">
            <a className="header-phone" href="tel:+79378407170">
              +7 937 840-71-70
            </a>
            <a className="button button-header" href="#hero-form">
              Получить расчёт
            </a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero-route" aria-hidden="true">
            <span />
            <i />
            <b />
          </div>

          <div className="shell hero-layout">
            <div className="hero-copy reveal">
              <p className="eyebrow">Банковские гарантии · 44‑ФЗ · 223‑ФЗ · 615‑ПП</p>
              <h1>Банковские гарантии для тендеров и закупок</h1>
              <p className="hero-lead">
                Подберём банк, проверим требования закупки и сопроводим оформление
                гарантии до выдачи — дистанционно по всей России.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#hero-form">
                  Получить расчёт <span aria-hidden="true">→</span>
                </a>
                <a className="button button-secondary-dark" href="tel:+79378407170">
                  Позвонить
                </a>
              </div>

              <ul className="hero-facts" aria-label="Ключевые условия">
                <li>
                  <span>01</span>
                  <strong>Предварительный расчёт</strong>
                  <small>в день обращения</small>
                </li>
                <li>
                  <span>02</span>
                  <strong>Подача заявки</strong>
                  <small>в подходящие банки</small>
                </li>
                <li>
                  <span>03</span>
                  <strong>Оплата комиссии</strong>
                  <small>напрямую банку</small>
                </li>
              </ul>
            </div>

            <div className="hero-form-wrap reveal reveal-delay-1" id="hero-form">
              <LeadForm
                context="hero"
                title="Оставьте номер — обсудим вашу задачу"
                description="Уточним условия закупки и расскажем, какие варианты можно рассмотреть."
                buttonLabel="Получить расчёт"
              />
            </div>
          </div>
        </section>

        <section className="section benefits-section" id="benefits">
          <div className="shell">
            <SectionMarker index="01" />
            <div className="section-heading reveal">
              <p className="section-kicker">Почему обращаются к нам</p>
              <h2>Берём оформление гарантии на себя</h2>
              <p>
                Подбираем банк, проверяем требования закупки и сопровождаем документы
                до выпуска.
              </p>
            </div>

            <div className="primary-benefits">
              {primaryBenefits.map((benefit, index) => (
                <article className={`primary-benefit reveal reveal-delay-${index}`} key={benefit.title}>
                  <span>{benefit.index}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              ))}
            </div>

            <ul className="secondary-benefits reveal" aria-label="Дополнительные условия">
              {secondaryBenefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section guarantees-section" id="guarantees">
          <div className="shell">
            <SectionMarker index="02" />
            <div className="section-heading section-heading-split reveal">
              <div>
                <p className="section-kicker">Виды гарантий</p>
                <h2>Какие банковские гарантии оформляем</h2>
              </div>
              <p>Для государственных, корпоративных и коммерческих закупок.</p>
            </div>

            <div className="guarantee-list">
              {guaranteeTypes.map((item, index) => (
                <article className={`guarantee-item reveal reveal-delay-${index % 3}`} key={item.title}>
                  <span>{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                  <a href="#apply" aria-label={`Уточнить условия: ${item.title}`}>
                    Уточнить <i aria-hidden="true">→</i>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="shell process-layout">
            <div className="process-intro reveal">
              <SectionMarker index="03" />
              <p className="section-kicker">Как оформляем</p>
              <h2>От первого обращения до готовой гарантии</h2>
              <p>
                Начинаем с короткой консультации. Дальше ведём заявку по понятному
                маршруту и заранее сообщаем, что потребуется.
              </p>
              <a className="button button-secondary" href="#apply">
                Начать оформление
              </a>
            </div>

            <ol className="process-route" aria-label="Этапы оформления">
              {processSteps.map((step, index) => (
                <li className={`reveal reveal-delay-${index % 3}`} key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section laws-section">
          <div className="shell">
            <SectionMarker index="04" dark />
            <div className="section-heading section-heading-dark reveal">
              <p className="section-kicker">Законодательство и закупки</p>
              <h2>Подбираем решение под требования закупки</h2>
              <p>
                Проверяем основание, документацию и условия заказчика до подачи заявки
                в банк.
              </p>
            </div>

            <div className="law-list">
              <article className="reveal">
                <strong>44‑ФЗ</strong>
                <p>Государственные и муниципальные закупки.</p>
              </article>
              <article className="reveal reveal-delay-1">
                <strong>223‑ФЗ</strong>
                <p>Закупки компаний с государственным участием.</p>
              </article>
              <article className="reveal reveal-delay-2">
                <strong>615‑ПП</strong>
                <p>Закупки для капитального ремонта.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section refusal-section" id="refusal">
          <div className="shell refusal-layout">
            <div className="refusal-copy reveal">
              <SectionMarker index="05" />
              <p className="section-kicker">Если банк уже отказал</p>
              <h2>Проверим заявку и предложим следующий шаг</h2>
              <p>
                Отказ одного банка не всегда означает, что гарантию нельзя оформить.
                Разберём возможную причину и определим, что можно сделать дальше.
              </p>
              <a className="button button-primary" href="#apply">
                Разобрать причину отказа
              </a>
            </div>

            <div className="refusal-checklist reveal reveal-delay-1">
              <p className="panel-label">Что проверим</p>
              <ul>
                {refusalChecks.map((item, index) => (
                  <li key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section payment-section">
          <div className="shell payment-layout">
            <div className="payment-copy reveal">
              <SectionMarker index="06" dark />
              <p className="section-kicker">Понятный порядок оплаты</p>
              <h2>Комиссия оплачивается напрямую банку</h2>
              <p>
                Сначала согласовываете условия. Затем банк выставляет счёт и после
                оплаты выпускает гарантию.
              </p>
            </div>

            <ol className="payment-route" aria-label="Порядок оплаты">
              <li className="reveal">
                <span>01</span>
                <div>
                  <strong>Согласовываем условия</strong>
                  <small>Стоимость известна до оплаты</small>
                </div>
              </li>
              <li className="reveal reveal-delay-1">
                <span>02</span>
                <div>
                  <strong>Получаете счёт банка</strong>
                  <small>Оплата по реквизитам банка</small>
                </div>
              </li>
              <li className="reveal reveal-delay-2">
                <span>03</span>
                <div>
                  <strong>Банк выпускает гарантию</strong>
                  <small>Получаете готовый документ</small>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="section documents-section" id="documents">
          <div className="shell documents-layout">
            <div className="documents-copy reveal">
              <SectionMarker index="07" />
              <p className="section-kicker">Документы</p>
              <h2>Что потребуется для оформления</h2>
              <p>
                Точный перечень зависит от банка и параметров гарантии. После
                консультации скажем, что понадобится в вашем случае.
              </p>
              <div className="documents-note">
                <span aria-hidden="true" />
                <strong>Для первой консультации документы не нужны</strong>
                <small>Достаточно имени и телефона.</small>
              </div>
            </div>

            <ol className="documents-list">
              {documents.map((document, index) => (
                <li className={`reveal reveal-delay-${index % 3}`} key={document}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{document}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq-section" id="faq">
          <div className="shell faq-layout">
            <div className="faq-intro reveal">
              <SectionMarker index="08" />
              <p className="section-kicker">Коротко о главном</p>
              <h2>Частые вопросы</h2>
              <p>Если вашего вопроса нет в списке, позвоните или оставьте номер.</p>
              <a className="text-link" href="#apply">
                Задать свой вопрос <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details className="reveal" key={faq.question} open={index === 0 ? true : undefined}>
                  <summary>
                    <span>{faq.question}</span>
                    <i aria-hidden="true">+</i>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section final-section" id="apply">
          <div className="final-route" aria-hidden="true">
            <span />
            <i />
          </div>
          <div className="shell final-layout">
            <div className="final-copy reveal">
              <SectionMarker index="09" dark />
              <p className="section-kicker">Консультация</p>
              <h2>Получите расчёт банковской гарантии</h2>
              <p>
                Оставьте имя и телефон. Уточним задачу, объясним порядок оформления и
                расскажем, какие варианты можно рассмотреть.
              </p>
              <a className="final-phone" href="tel:+79378407170">
                +7 937 840-71-70
              </a>
              <small>Для консультации по вашей закупке</small>
            </div>

            <div className="final-form-wrap reveal reveal-delay-1">
              <LeadForm
                context="final"
                title="Оставить заявку"
                description="Перезвоним и уточним параметры вашей задачи."
                buttonLabel="Получить консультацию"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-main">
          <a className="brand brand-footer" href="#top" aria-label="ГАРАНТ СИТИ — наверх">
            <span className="brand-symbol" aria-hidden="true">
              <i />
              <b />
            </span>
            <span className="brand-copy">
              <strong>ГАРАНТ СИТИ</strong>
              <small>Банковские гарантии</small>
            </span>
          </a>

          <nav className="footer-nav" aria-label="Навигация в подвале">
            <a href="#guarantees">Виды гарантий</a>
            <a href="#process">Как оформить</a>
            <a href="#documents">Документы</a>
            <a href="#faq">Вопросы</a>
          </nav>

          <div className="footer-contact">
            <a href="tel:+79378407170">+7 937 840-71-70</a>
            <span>Дистанционно по всей России</span>
          </div>
        </div>

        <div className="shell footer-bottom">
          <p>Компания не является банком. Банковские гарантии выдаются кредитными организациями.</p>
          <details id="privacy">
            <summary>Обработка персональных данных</summary>
            <p id="privacy-note">
              Имя и телефон используются только для ответа на обращение и не передаются
              третьим лицам без законных оснований.
            </p>
          </details>
        </div>
      </footer>

      <div className="mobile-action-bar" aria-label="Быстрые действия">
        <a href="tel:+79378407170">Позвонить</a>
        <a href="#hero-form">Получить расчёт</a>
      </div>
    </>
  );
}
