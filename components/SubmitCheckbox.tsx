"use client";

/** Checkbox that submits its parent form on tap — used for the outreach checklist. */
export function SubmitCheckbox({ checked }: { checked: boolean }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      readOnly
      onClick={(e) => (e.currentTarget.closest("form") as HTMLFormElement).requestSubmit()}
    />
  );
}
