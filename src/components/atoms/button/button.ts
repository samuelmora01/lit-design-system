import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { buttonStyles } from "./button.css.ts";

@customElement("ds-button")
export class Button extends LitElement {

  @property({ type: String })
  variant = "primary";

  static styles = buttonStyles;

  render() {
    return html`
      <button class=${this.variant}>
        <slot></slot>
      </button>
    `;
  }
}