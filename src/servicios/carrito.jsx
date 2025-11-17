import axios from "axios"
/*
const url = 'https://68bee8d29c70953d96ee2758.mockapi.io/api/pedidos/'
*/
const url = 'https://690aa2fe1a446bb9cc232e83.mockapi.io/api/pedidos'

const enviar = pedido => axios.post(url, pedido, {
    headers: { 'content-type':'application/json'}
}).then(r => r.data)

/* const enviar = pedido => fetch(url, {
    method: 'POST',
    body: JSON.stringify(pedido),
    headers: { 'content-type':'application/json'}
}).then(r => r.json()) */


/* ---------------------------------- */
/*            exportación             */
/* ---------------------------------- */
export default {
    enviar,        // POST
}

