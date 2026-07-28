import { css } from "lit";

export const buttonStyles = css`

button{
    border:none;
    border-radius:8px;
    padding:12px 18px;
    cursor:pointer;
    color:white;
    font-size:14px;
    transition:.3s;
}
.primary{
    background:#2563eb;
}
.primary:hover{
    background:#1d4ed8;
}
.secondary{
    background:#6b7280;
}
.secondary:hover{
    background:#4b5563;
}
.danger{
    background:#dc2626;
}
.danger:hover{
    background:#b91c1c;
}
`;