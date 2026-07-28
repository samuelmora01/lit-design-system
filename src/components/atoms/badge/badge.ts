import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { badgeStyles } from "./badge.css.ts";

@customElement("ds-badge")
export class Badge extends LitElement {

    @property()
    variant = "success";

    static styles = badgeStyles;

    render(){

        return html`

            <span class=${this.variant}>

                <slot></slot>

            </span>

        `;

    }

}