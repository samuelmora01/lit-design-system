import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { showcaseStyles } from "./showcase.css.ts";

@customElement("ds-showcase")
export class Showcase extends LitElement{

    @property()
    heading = "Lit Design System";

    static styles = showcaseStyles;

    render(){

        return html`

            <h1>${this.heading}</h1>

            <slot></slot>

        `;

    }

}

declare global {
  interface HTMLElementTagNameMap {
    "ds-showcase": Showcase;
  }
}
