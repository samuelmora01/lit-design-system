import { ButtonVariant } from './button-variant.enum';

/**
 * Única fuente de verdad: variante -> clase CSS definida en button.css.ts.
 * Las clases van prefijadas para que el mapa sea real y no un identidad,
 * y para que renombrar una clase CSS no obligue a tocar el enum público.
 */
export const buttonStyleClasses: Record<ButtonVariant, string> = {
  [ButtonVariant.PRIMARY]: 'btn--primary',
  [ButtonVariant.SECONDARY]: 'btn--secondary',
  [ButtonVariant.DANGER]: 'btn--danger',
};

export const DEFAULT_BUTTON_VARIANT = ButtonVariant.PRIMARY;

/** El atributo HTML es texto libre: valida antes de confiar en él. */
export function isButtonVariant(value: string): value is ButtonVariant {
  return Object.values(ButtonVariant).includes(value as ButtonVariant);
}

/** Devuelve la clase CSS de la variante, cayendo al default si es inválida. */
export function getButtonStyleClass(variant: string): string {
  return buttonStyleClasses[
    isButtonVariant(variant) ? variant : DEFAULT_BUTTON_VARIANT
  ];
}
