// 汎用UIコンポーネントの型定義

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}

export interface InputProps {
  modelValue: string;
  placeholder?: string;
}

export interface CheckboxProps {
  modelValue: boolean;
}
