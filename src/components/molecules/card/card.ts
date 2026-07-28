import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";
import { cardStyles } from "./card.css.ts";

@customElement("ds-card")
export class Card extends LitElement{

    static styles = cardStyles;

    render(){

        return html`
        <div class="card">

            <div class="header">
                <slot name="header"></slot>
            </div>

            <div class="content">
                <slot></slot>
            </div>

            <div class="footer">
                <slot name="footer"></slot>
            </div>

        </div>

        `;

    }

}