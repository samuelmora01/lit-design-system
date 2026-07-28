import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";
import { searchBarStyles } from "./search-bar.css.ts";

@customElement("ds-search-bar")
export class SearchBar extends LitElement{

    static styles = searchBarStyles;

    render(){

        return html`

        <div class="container">

            <ds-inputplaceholder="Buscar..."></ds-inputplaceholder=>
            <ds-buttonBuscar</ds-button>

        </div>

        `;

    }

}