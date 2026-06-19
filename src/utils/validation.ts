import type { Field, TemplateValues } from '../types/templates';

export function isFieldVisible(field: Field, values: TemplateValues): boolean {
  return field.visibleWhen ? field.visibleWhen(values) : true;
}

export function isFieldRequired(field: Field, values: TemplateValues): boolean {
  if (!isFieldVisible(field, values)) return false;
  if (field.requiredWhen) return field.requiredWhen(values);
  if (field.type === "checkbox") return field.required === true;
  return field.required !== false;
}

export function getFieldId(field: Field): string {
  return "field_" + field.key;
}

export function getFieldGroupId(field: Field): string {
  return getFieldId(field) + "_group";
}

export function normalizePlaceholderKey(key: string): string {
  return String(key)
    .replace(/[‘’‚‛]/g, "'")
    .replace(/[“”„‟]/g, '"')
    .replace(/ /g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
