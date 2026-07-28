import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("ds-showcase")
export class Showcase extends LitElement{

    render(){

        return html`

            <h1>Lit Design System</h1>

            <slot></slot>

        `;

    }

}