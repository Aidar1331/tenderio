"use client";

import { FormEvent, useId, useState } from "react";

const laws = ["44-ФЗ", "223-ФЗ", "615-ПП", "Другое"];

type FieldName = "inn" | "phone";

export default function DealCalculator() {
  const innId = useId();
  const purchaseId = useId();
  const phoneId = useId();
  const consentId = useId();
  const [law, setLaw] = useState("44-ФЗ");
  const [inn, setInn] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [prepared, setPrepared] = useState(false);

  function validate(name: FieldName, value: string) {
    const digits = value.replace(/\D/g, "");
    let message = "";

    if (name === "inn" && digits.length !== 10 && digits.length !== 12) {
      message = "Введите 10 или 12 цифр ИНН";
    }

    if (name === "phone" && digits.length < 10) {
      message = "Введите номер телефона полностью";
    }

    setErrors((current) => ({ ...current, [name]: message }));
    return !message;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const innValid = validate("inn", inn);
    const phoneValid = validate("phone", phone);
    setPrepared(innValid && phoneValid);
  }

  return (
    <form className="deal-calculator" onSubmit={handleSubmit} aria-labelledby="calculator-title">
      <div className="calculator-head">
        <div>
          <span className="panel-kicker">Решение на старте</span>
          <h2 id="calculator-title">Получить предварительное предложение</h2>
        </div>
        <span className="calculator-status">
          <span aria-hidden="true" /> Онлайн
        </span>
      </div>

      <fieldset className="law-fieldset">
        <legend>Основание гарантии</legend>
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

      <div className="calculator-fields">
        <div className="form-field">
          <label htmlFor={innId}>ИНН</label>
          <input
            id={innId}
            name="inn"
            inputMode="numeric"
            autoComplete="off"
            maxLength={12}
            placeholder="10 или 12 цифр"
            value={inn}
            aria-invalid={Boolean(errors.inn)}
            aria-describedby={errors.inn ? `${innId}-error` : undefined}
            onChange={(event) => {
              setInn(event.target.value.replace(/\D/g, "").slice(0, 12));
              setPrepared(false);
            }}
            onBlur={(event) => validate("inn", event.target.value)}
            required
          />
          {errors.inn ? (
            <span className="field-error" id={`${innId}-error`} role="alert">
              {errors.inn}
            </span>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor={purchaseId}>Номер закупки</label>
          <input
            id={purchaseId}
            name="purchase"
            placeholder="Если уже известен"
            onChange={() => setPrepared(false)}
          />
        </div>

        <div className="form-field form-field-wide">
          <label htmlFor={phoneId}>Телефон</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 900 000-00-00"
            value={phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            onChange={(event) => {
              setPhone(event.target.value);
              setPrepared(false);
            }}
            onBlur={(event) => validate("phone", event.target.value)}
            required
          />
          {errors.phone ? (
            <span className="field-error" id={`${phoneId}-error`} role="alert">
              {errors.phone}
            </span>
          ) : null}
        </div>
      </div>

      <label className="consent" htmlFor={consentId}>
        <input id={consentId} name="consent" type="checkbox" required />
        <span>Согласен на обработку данных для ответа на запрос</span>
      </label>

      <button className="button button-calculator" type="submit">
        Получить предложение <span aria-hidden="true">→</span>
      </button>

      {prepared ? (
        <div className="form-status" role="status">
          <strong>Поля заполнены.</strong>
          <span>Перед запуском к форме подключается CRM или почта компании.</span>
        </div>
      ) : (
        <p className="calculator-note">Без обязательств. Это предварительный запрос.</p>
      )}
    </form>
  );
}
