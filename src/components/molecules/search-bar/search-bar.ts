import { LitElement, html } from "lit";
import { customElement } from "lit/decorators.js";
import { searchBarStyles } from "./search-bar.css.ts";
import "../../atoms/input";
import "../../atoms/button";

@customElement("ds-search-bar")
export class SearchBar extends LitElement{

    static styles = searchBarStyles;

    render(){

        return html`

        <div class="container">

            <ds-input placeholder="Buscar..."></ds-input>
            <ds-button variant="primary">Buscar</ds-button>

        </div>

        `;

    }

}