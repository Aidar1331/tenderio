"use client";

import { FormEvent, useId, useState } from "react";

export default function LeadForm() {
  const nameId = useId();
  const phoneId = useId();
  const innId = useId();
  const purchaseId = useId();
  const consentId = useId();
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPrepared(true);
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit} aria-label="Запрос на расчёт">
      <div className="lead-form-head">
        <span className="panel-kicker">Предварительная оценка</span>
        <h3>Передайте параметры задачи</h3>
        <p>Уточним детали и определим, какие варианты можно рассматривать дальше.</p>
      </div>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor={nameId}>Как к вам обращаться</label>
          <input id={nameId} name="name" autoComplete="name" placeholder="Имя" required />
        </div>
        <div className="form-field">
          <label htmlFor={phoneId}>Телефон</label>
          <input
            id={phoneId}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+7 900 000-00-00"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor={innId}>ИНН</label>
          <input
            id={innId}
            name="inn"
            inputMode="numeric"
            minLength={10}
            maxLength={12}
            pattern="[0-9]{10}|[0-9]{12}"
            placeholder="10 или 12 цифр"
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor={purchaseId}>Номер закупки</label>
          <input id={purchaseId} name="purchase" placeholder="Необязательно" />
        </div>
      </div>

      <label className="consent" htmlFor={consentId}>
        <input id={consentId} name="consent" type="checkbox" required />
        <span>
          Согласен на обработку данных для ответа на запрос. Условия описаны внизу страницы.
        </span>
      </label>

      <button className="button button-form" type="submit">
        Отправить на расчёт <span aria-hidden="true">→</span>
      </button>

      {prepared ? (
        <div className="form-status" role="status">
          <strong>Данные формы проверены.</strong>
          <span>Канал приёма заявок подключается перед запуском сайта.</span>
        </div>
      ) : (
        <p className="form-note">Без обязательств. Итоговые условия определяет банк.</p>
      )}
    </form>
  );
}
