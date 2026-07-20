import DealCalculator from "./components/DealCalculator";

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

          <p className="header-caption">Банковские гарантии для бизнеса</p>

          <a className="button button-small button-header" href="#calculator-title">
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
                до выдачи. Дистанционно, без визита в банк.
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
      </main>
    </>
  );
}
