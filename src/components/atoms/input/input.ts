import { LitElement, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { inputStyles } from "./input.css.ts";

@customElement("ds-input")
export class Input extends LitElement {

    @property()
    placeholder = "";

    static styles = inputStyles;

    render(){

        return html`

            <input
                placeholder=${this.placeholder}
            >

        `;

    }

}