"use client";

import {
  useEffect,
  useId,
  useReducer,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { wipeUp } from "@/components/wipe-up";
import { gsap, HOVER, MOTION, useGSAP } from "@/features/home/motion/gsap";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Flow, FormField } from "@/content/types";
import {
  initialState,
  reduce,
  selectOptions,
  validityMessage,
} from "./flow-form";
import s from "./collaborate.module.css";

/** A field's longest answer, by type (native `maxlength`). */
const MAX: Partial<Record<FormField["type"], number>> = {
  text: 120,
  email: 200,
  tel: 20,
  textarea: 2000,
};
const TONES = ["cobalt", "amber", "vermilion"] as const;
/** A step's fields come in from their foot, one after another. */
const SHUT = "inset(100% 0% 0% 0%)";
const OPEN = "inset(0% 0% 0% 0%)";

type Props = {
  flows: Flow[];
  fieldNames: string[];
  process: string[];
  initial: number | null;
  t: Dictionary["collaborate"];
};

/**
 * The three flow cards (SPEC Part 1, Hợp tác & Liên hệ). A card opens its multi-step
 * form in place, one at a time, and each flow keeps its own answers. The browser checks
 * the fields; Next and Submit are the form's submit button, so a step can't be left
 * with an invalid field. In the UI phase (plan D8) the last step ends at the
 * confirmation and sends nothing: where submissions go is still open.
 */
export function Flows({ flows, fieldNames, process, initial, t }: Props) {
  const root = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<number | null>(initial);
  const [states, dispatch] = useReducer(
    (
      all: ReturnType<typeof initialState>[],
      a: { flow: number; action: Parameters<typeof reduce>[1] },
    ) =>
      all.map((st, i) =>
        i === a.flow ? reduce(st, a.action, flows[i].steps.length) : st,
      ),
    flows,
    (f) => f.map(initialState),
  );
  const panels = useId();

  const state = open === null ? null : states[open];
  const focusKey = open === null ? "" : `${open}-${state!.step}-${state!.done}`;

  useEffect(() => {
    if (!focusKey) return;
    root.current
      ?.querySelector<HTMLElement>(
        "[data-panel]:not([hidden]) :is([data-confirmation], input, select, textarea)",
      )
      ?.focus();
  }, [focusKey]);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(HOVER, () => wipeUp(root.current!));
      media.add(MOTION, () => {
        const fields = root.current!.querySelectorAll("[data-reveal]");
        if (fields.length)
          gsap.fromTo(
            fields,
            { clipPath: SHUT, y: 24 },
            {
              clipPath: OPEN,
              y: 0,
              duration: 0.7,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "clipPath,transform",
            },
          );
      });
    },
    { scope: root, dependencies: [focusKey], revertOnUpdate: true },
  );

  return (
    <ul ref={root} className={s.flows} aria-label={t.flows}>
      {flows.map((flow, i) => {
        const isOpen = open === i;
        const st = states[i];
        const last = st.step === flow.steps.length - 1;
        const step = flow.steps[st.step];
        const submit = (event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          dispatch({ flow: i, action: { type: last ? "submit" : "next" } });
        };
        return (
          <li
            key={flow.slug}
            className={`${s.flow} ${s[TONES[i % TONES.length]]}`}
            data-open={isOpen ? "" : undefined}
          >
            <h2 className={s.flowHead}>
              <button
                type="button"
                className={s.flowButton}
                data-wipe
                aria-expanded={isOpen}
                aria-controls={`${panels}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className={s.fill} aria-hidden="true" data-fill />
                <span className={s.flowCode}>{flow.code}</span>
                <span className={s.flowTitle}>{flow.title}</span>
                <span className={s.flowAudience}>{flow.audience}</span>
                <span className={s.flowAction}>
                  {isOpen ? t.close : t.open}{" "}
                  <span aria-hidden="true">{isOpen ? "×" : "→"}</span>
                </span>
              </button>
            </h2>
            <div id={`${panels}-${i}`} hidden={!isOpen} data-panel>
              {isOpen &&
                (st.done ? (
                  <div
                    className={s.confirmation}
                    tabIndex={-1}
                    role="status"
                    data-confirmation
                  >
                    <p className={s.confirmationTitle}>{t.done}</p>
                    <p>{t.doneBody}</p>
                    <ol
                      className={s.confirmationSteps}
                      aria-label={t.processLabel}
                    >
                      {process.map((text, n) => (
                        <li key={text}>
                          <span className={s.confirmationNumber}>
                            {String(n + 1).padStart(2, "0")}
                          </span>
                          {text}
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : (
                  <form className={s.form} onSubmit={submit}>
                    <ol className={s.indicator} aria-label={t.progress}>
                      {flow.steps.map((item, n) => (
                        <li
                          key={item.title}
                          aria-current={n === st.step ? "step" : undefined}
                          data-state={
                            n < st.step
                              ? "done"
                              : n === st.step
                                ? "now"
                                : "todo"
                          }
                        >
                          <span className={s.indicatorNumber}>{n + 1}</span>
                          <span className={s.indicatorTitle}>{item.title}</span>
                        </li>
                      ))}
                    </ol>
                    <p className={s.stepCount}>
                      {t.stepOf
                        .replace("{step}", String(st.step + 1))
                        .replace("{total}", String(flow.steps.length))}
                    </p>
                    <div className={s.fields}>
                      {step.fields.map((field) => (
                        <Field
                          key={field.name}
                          field={field}
                          value={st.answers[field.name] ?? ""}
                          options={selectOptions(field.options, fieldNames)}
                          t={t}
                          onChange={(value) =>
                            dispatch({
                              flow: i,
                              action: {
                                type: "answer",
                                name: field.name,
                                value,
                              },
                            })
                          }
                        />
                      ))}
                    </div>
                    <div className={s.actions}>
                      {st.step > 0 && (
                        <button
                          type="button"
                          className={s.back}
                          onClick={() =>
                            dispatch({ flow: i, action: { type: "back" } })
                          }
                        >
                          <span aria-hidden="true">←</span> {t.back}
                        </button>
                      )}
                      <button type="submit" className={s.next}>
                        {last ? t.submit : t.next}{" "}
                        <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </form>
                ))}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Field({
  field,
  value,
  options,
  t,
  onChange,
}: {
  field: FormField;
  value: string;
  options: string[];
  t: Dictionary["collaborate"];
  onChange: (value: string) => void;
}) {
  const required = field.required !== false;
  const common = {
    name: field.name,
    value,
    required,
    onChange: (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      e.currentTarget.setCustomValidity("");
      onChange(e.target.value);
    },
    // The browser checks the field; its message is ours, in Vietnamese.
    onInvalid: (
      e: React.FormEvent<
        HTMLElement & {
          validity: ValidityState;
          setCustomValidity(m: string): void;
        }
      >,
    ) =>
      e.currentTarget.setCustomValidity(
        validityMessage(e.currentTarget.validity, t.errors),
      ),
  };
  return (
    <label
      className={`${s.field} ${field.type === "textarea" ? s.wide : ""}`}
      data-reveal
    >
      <span>
        {field.label}
        {!required && <em> ({t.optional})</em>}
      </span>
      {field.type === "textarea" ? (
        <textarea {...common} rows={5} maxLength={MAX.textarea} />
      ) : field.type === "select" ? (
        <select {...common}>
          <option value="">{t.choose}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input
          {...common}
          type={field.type}
          maxLength={MAX[field.type]}
          autoComplete={
            field.type === "email"
              ? "email"
              : field.type === "tel"
                ? "tel"
                : "off"
          }
        />
      )}
    </label>
  );
}
