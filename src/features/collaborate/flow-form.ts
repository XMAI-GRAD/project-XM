/** The multi-step form's state and the `?luong=` param (pure; tested in flow-form.test.ts). */

export interface FormState {
  step: number;
  answers: Record<string, string>;
  done: boolean;
}

export type FormAction =
  | { type: "answer"; name: string; value: string }
  | { type: "next" }
  | { type: "back" }
  | { type: "submit" };

/** `?luong=1|2|3` → the flow's index; anything else (or a repeated param) → null. */
export function flowFromParam(
  param: string | string[] | undefined,
  count: number,
): number | null {
  if (typeof param !== "string" || !/^[1-9]$/.test(param)) return null;
  const index = Number(param) - 1;
  return index < count ? index : null;
}

export const initialState = (): FormState => ({
  step: 0,
  answers: {},
  done: false,
});

/** Moving between steps never touches the answers. */
export function reduce(
  state: FormState,
  action: FormAction,
  stepCount: number,
): FormState {
  switch (action.type) {
    case "answer":
      return {
        ...state,
        answers: { ...state.answers, [action.name]: action.value },
      };
    case "next":
      return { ...state, step: Math.min(state.step + 1, stepCount - 1) };
    case "back":
      return { ...state, step: Math.max(state.step - 1, 0) };
    case "submit":
      return { ...state, done: true };
  }
}

/** A select's choices; `"fields"` stands for the five field names. */
export const selectOptions = (
  options: string[] | "fields" | undefined,
  fieldNames: string[],
): string[] =>
  options === "fields" ? fieldNames : Array.isArray(options) ? options : [];

export interface FieldErrors {
  required: string;
  email: string;
  tooLong: string;
}

/** The Vietnamese message for a field's `ValidityState` ("" when it is valid). */
export const validityMessage = (
  v: { valueMissing: boolean; typeMismatch: boolean; tooLong: boolean },
  errors: FieldErrors,
): string =>
  v.valueMissing
    ? errors.required
    : v.typeMismatch
      ? errors.email
      : v.tooLong
        ? errors.tooLong
        : "";
