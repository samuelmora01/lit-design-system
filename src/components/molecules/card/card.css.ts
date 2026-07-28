import { css } from "lit";

export const cardStyles = css`
:host{
display:block;
}
.card{
background:white;
border-radius:12px;
padding:20px;
box-shadow:0 2px 10px rgba(0,0,0,.12);
display:flex;
flex-direction:column;
gap:16px;
max-width:350px;
}
.header{
font-size:22px;
font-weight:bold;
}
.content{
color:#555;
}
.footer{
display:flex;
justify-content:flex-end;
}

`;