//https://www.npmjs.com/package/axios
//https://axios-http.com/

import axios from "axios";

const url = 'https://690aa2fe1a446bb9cc232e83.mockapi.io/api/productos/'


const getAll = () => axios.get(url).then(r => r.data)

const guardar = prod => axios.post(url, prod, {
    headers: { 'content-type':'application/json'}
}).then(r => r.data)

const actualizar = (id,prod) => axios.put(url+id, prod, {
    headers: { 'content-type':'application/json'}
}).then(r => r.data)

const eliminar = id => axios.delete(url+id).then(r => r.data)

/* const getAll = () => fetch(url).then(r => r.json())

const guardar = prod => fetch(url, {
    method: 'POST',
    body: JSON.stringify(prod),
    headers: { 'content-type':'application/json'}
}).then(r => r.json())

const actualizar = (id,prod) => fetch(url+id, {
    method: 'PUT',
    body: JSON.stringify(prod),
    headers: { 'content-type':'application/json'}
}).then(r => r.json())

const eliminar = id => fetch(url+id, {
    method: 'DELETE'
}).then(r => r.json()) */

// demo de axios
/* ;(async () => {
    //const rta = await axios(url)

    //const rta = await axios.get(url)
    //console.log(rta.data)

    const {data:productos} = await axios.get(url)
    console.log(productos)
})() */


/* ---------------------------------- */
/*            exportación             */
/* ---------------------------------- */
export default {
    getAll,         // GET
    guardar,        // POST
    actualizar,     // PUT
    eliminar        // DELETE
}

