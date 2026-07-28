import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { buttonStyles } from "./button.css.ts";
import {
  ButtonVariant,
  DEFAULT_BUTTON_VARIANT,
  getButtonStyleClass,
} from "../../../types/button";

@customElement("ds-button")
export class Button extends LitElement {

  @property({ type: String })
  variant: ButtonVariant = DEFAULT_BUTTON_VARIANT;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  static styles = buttonStyles;

  render() {
    return html`
      <button
        class=${getButtonStyleClass(this.variant)}
        ?disabled=${this.disabled}
      >
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "ds-button": Button;
  }
}
