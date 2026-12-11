"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import s from "./projects.module.css";

/**
 * An event's registration, opened in place by its button. The browser checks the
 * fields (`required`, `type="email"`, `maxlength`). In the UI phase (plan D8) a valid
 * form ends at its confirmation and sends nothing: where registrations go is still
 * open (SPEC Part 1, Open).
 */
export function Registration({ t }: { t: Dictionary["projects"] }) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const id = useId();
  const firstField = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && !done) firstField.current?.focus();
  }, [open, done]);
  useEffect(() => {
    if (done) confirmation.current?.focus();
  }, [done]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <div className={s.registration}>
      <button
        type="button"
        className={s.registerButton}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? t.closeForm : t.register}{" "}
        <span aria-hidden="true">{open ? "×" : "→"}</span>
      </button>
      <div id={id} hidden={!open}>
        {done ? (
          <div
            ref={confirmation}
            className={s.confirmation}
            tabIndex={-1}
            role="status"
          >
            <p className={s.confirmationTitle}>{t.form.done}</p>
            <p>{t.form.doneBody}</p>
          </div>
        ) : (
          <form className={s.form} onSubmit={submit}>
            <h3 className={s.formTitle}>{t.form.title}</h3>
            <label className={s.formField}>
              <span>{t.form.name}</span>
              <input
                ref={firstField}
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
              />
            </label>
            <label className={s.formField}>
              <span>{t.form.email}</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
              />
            </label>
            <label className={s.formField}>
              <span>{t.form.phone}</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={20}
              />
            </label>
            <label className={s.formField}>
              <span>{t.form.organisation}</span>
              <input
                name="organisation"
                type="text"
                autoComplete="organization"
                maxLength={160}
              />
            </label>
            <label className={`${s.formField} ${s.formWide}`}>
              <span>{t.form.note}</span>
              <textarea name="note" rows={4} maxLength={1000} />
            </label>
            <button type="submit" className={s.submit}>
              {t.form.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
