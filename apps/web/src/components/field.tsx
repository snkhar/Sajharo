import type { ReactElement, ReactNode } from "react";
import { cloneElement } from "react";

type ControlProps = { id?: string; "aria-invalid"?: boolean; "aria-describedby"?: string };

type FieldProps = {
  id: string;
  label: ReactNode;
  error?: string;
  wide?: boolean;
  children: ReactElement<ControlProps>;
};

export function Field({ id, label, error, wide, children }: FieldProps) {
  const errorId = `${id}-error`;
  return (
    <div className={wide ? "field wide" : "field"}>
      <label htmlFor={id}>{label}</label>
      {cloneElement(children, { id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errorId : undefined })}
      {error ? (
        <p id={errorId} className="error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

/** Moves focus to the first field with a problem, so it is found on a small screen. */
export function focusFirstError(form: HTMLFormElement, names: string[]) {
  const control = names.length > 0 ? form.elements.namedItem(names[0]) : null;
  if (control instanceof HTMLElement) {
    control.focus();
  }
}
