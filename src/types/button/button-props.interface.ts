import type { ButtonVariant } from './button-variant.enum';

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  disabled?: boolean;
}
