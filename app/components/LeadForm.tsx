"use client";

import { FormEvent, useId, useState } from "react";

type FieldName = "inn" | "phone";

export default function LeadForm() {
  const phoneId = useId();
  const innId = useId();
  const purchaseId = useId();
  const consentId = useId();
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
    <form className="lead-form" onSubmit={handleSubmit} aria-label="Запрос на расчёт">
      <div className="lead-form-head">
        <span className="panel-kicker">Заявка</span>
        <h3>Рассчитаем под вашу задачу</h3>
        <p>Три поля — чтобы начать проверку без длинной анкеты.</p>
      </div>

      <div className="form-grid">
        <div className="form-field form-field-wide">
          <label htmlFor={phoneId}>Телефон</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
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
      </div>

      <label className="consent" htmlFor={consentId}>
        <input id={consentId} name="consent" type="checkbox" required />
        <span>Согласен на обработку данных для ответа на запрос</span>
      </label>

      <button className="button button-form" type="submit">
        Получить предложение <span aria-hidden="true">→</span>
      </button>

      {prepared ? (
        <div className="form-status" role="status">
          <strong>Поля заполнены.</strong>
          <span>Канал приёма заявок подключается перед запуском сайта.</span>
        </div>
      ) : (
        <p className="form-note">Без обязательств. Итоговые условия определяет банк.</p>
      )}
    </form>
  );
}
