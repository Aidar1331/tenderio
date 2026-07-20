"use client";

import { FormEvent, useId, useState } from "react";

type LeadFormProps = {
  context: "hero" | "final";
  title: string;
  description: string;
  buttonLabel: string;
};

type FieldName = "name" | "phone";

export default function LeadForm({ context, title, description, buttonLabel }: LeadFormProps) {
  const nameId = useId();
  const phoneId = useId();
  const consentId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [prepared, setPrepared] = useState(false);

  function validate(field: FieldName, value: string) {
    let message = "";

    if (field === "name" && value.trim().length < 2) {
      message = "Укажите имя";
    }

    if (field === "phone" && value.replace(/\D/g, "").length < 10) {
      message = "Введите номер телефона полностью";
    }

    setErrors((current) => ({ ...current, [field]: message }));
    return !message;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nameValid = validate("name", name);
    const phoneValid = validate("phone", phone);
    setPrepared(nameValid && phoneValid);
  }

  return (
    <form className={`lead-form lead-form-${context}`} onSubmit={handleSubmit}>
      <div className="lead-form-heading">
        <span className="form-index">Заявка / 01</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="form-fields">
        <div className="form-field">
          <label htmlFor={nameId}>Имя</label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Как к вам обращаться"
            value={name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${nameId}-error` : undefined}
            required
            onChange={(event) => {
              setName(event.target.value);
              setPrepared(false);
            }}
            onBlur={(event) => validate("name", event.target.value)}
          />
          {errors.name ? (
            <span className="field-error" id={`${nameId}-error`} role="alert">
              {errors.name}
            </span>
          ) : null}
        </div>

        <div className="form-field">
          <label htmlFor={phoneId}>Телефон</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7 (___) ___-__-__"
            value={phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${phoneId}-error` : undefined}
            required
            onChange={(event) => {
              setPhone(event.target.value);
              setPrepared(false);
            }}
            onBlur={(event) => validate("phone", event.target.value)}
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
        <span>
          Согласен на обработку контактных данных для ответа на обращение
        </span>
      </label>

      <button className="button button-form" type="submit">
        {buttonLabel} <span aria-hidden="true">→</span>
      </button>

      {prepared ? (
        <div className="form-status" role="status" aria-live="polite">
          <strong>Данные заполнены.</strong>
          <span>Форма готова к подключению к вашему каналу заявок.</span>
        </div>
      ) : (
        <p className="form-note">Без спама и навязчивых звонков.</p>
      )}
    </form>
  );
}
