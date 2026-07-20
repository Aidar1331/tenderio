"use client";

import { useId, useState } from "react";

const guaranteeOptions = [
  "На участие",
  "На исполнение контракта",
  "На возврат аванса",
  "На гарантийные обязательства",
  "Для коммерческого договора",
];

const laws = ["44-ФЗ", "223-ФЗ", "615-ПП", "Другое"];

const formatMoney = (value: number) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(value) + " ₽";

export default function DealCalculator() {
  const typeId = useId();
  const amountId = useId();
  const termId = useId();
  const [law, setLaw] = useState("44-ФЗ");
  const [type, setType] = useState(guaranteeOptions[1]);
  const [amount, setAmount] = useState(1_500_000);
  const [term, setTerm] = useState(365);

  return (
    <div className="deal-calculator" aria-labelledby="calculator-title">
      <div className="calculator-head">
        <div>
          <span className="panel-kicker">Пульт сделки</span>
          <h2 id="calculator-title">Параметры гарантии</h2>
        </div>
        <span className="calculator-status">
          <span aria-hidden="true" /> Предварительно
        </span>
      </div>

      <fieldset className="law-fieldset">
        <legend>Основание</legend>
        <div className="law-options">
          {laws.map((item) => (
            <label className={law === item ? "is-selected" : ""} key={item}>
              <input
                type="radio"
                name="law"
                value={item}
                checked={law === item}
                onChange={(event) => setLaw(event.target.value)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="calculator-field">
        <label htmlFor={typeId}>Вид гарантии</label>
        <div className="select-wrap">
          <select id={typeId} value={type} onChange={(event) => setType(event.target.value)}>
            {guaranteeOptions.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="range-field">
        <div className="range-head">
          <label htmlFor={amountId}>Сумма гарантии</label>
          <output htmlFor={amountId}>{formatMoney(amount)}</output>
        </div>
        <input
          id={amountId}
          type="range"
          min="100000"
          max="30000000"
          step="50000"
          value={amount}
          onChange={(event) => setAmount(Number(event.target.value))}
        />
        <div className="range-scale" aria-hidden="true">
          <span>100 тыс.</span>
          <span>30 млн</span>
        </div>
      </div>

      <div className="range-field">
        <div className="range-head">
          <label htmlFor={termId}>Срок</label>
          <output htmlFor={termId}>{term} дней</output>
        </div>
        <input
          id={termId}
          type="range"
          min="30"
          max="1500"
          step="5"
          value={term}
          onChange={(event) => setTerm(Number(event.target.value))}
        />
        <div className="range-scale" aria-hidden="true">
          <span>30 дней</span>
          <span>до 1 500 дней</span>
        </div>
      </div>

      <div className="calculation-summary" role="status" aria-live="polite">
        <span>Собрано</span>
        <p>{type} · {law}</p>
        <strong>{formatMoney(amount)} · {term} дней</strong>
      </div>

      <a className="button button-calculator" href="#request">
        Получить предварительный расчёт <span aria-hidden="true">→</span>
      </a>
      <p className="calculator-note">
        Итоговое решение и условия определяет банк после проверки документов.
      </p>
    </div>
  );
}
