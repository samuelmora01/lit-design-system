import { css } from "lit";

export const inputStyles = css`

:host{
    display:block;
}

input{
    width:100%;
    padding:12px;
    border:1px solid #d1d5db;
    border-radius:8px;
    font-size:14px;
    outline:none;
    transition:.2s;
    box-sizing:border-box;
}

input:focus{
    border-color:#2563eb;
}

`;