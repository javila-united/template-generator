export interface FieldOption {
  value: string;
  label: string;
}

export type FieldType = 'text' | 'textarea' | 'radio' | 'checkbox' | 'select';

export interface Field {
  key: string;
  label: string;
  hint?: string;
  placeholder?: string;
  type?: FieldType;
  textarea?: boolean;
  wide?: boolean;
  required?: boolean;
  defaultValue?: string | boolean;
  checkboxLabel?: string;
  options?: FieldOption[];
  visibleWhen?: (values: Record<string, any>) => boolean;
  requiredWhen?: (values: Record<string, any>) => boolean;
}

export interface Section {
  label: string;
  fields: Field[];
}

export interface Template {
  title: string;
  subtitle: string;
  file: string;
  alternateFiles?: Record<string, string>;
  sections: Section[];
}

export type Templates = Record<string, Template>;

export interface FieldValue {
  [key: string]: string | boolean;
}

export interface FormErrors {
  [key: string]: boolean;
}

export interface TemplateValues extends FieldValue {
  [key: string]: any;
}
