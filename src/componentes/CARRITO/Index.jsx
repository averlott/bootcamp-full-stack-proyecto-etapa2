/*import { useState } from 'react'*/
import './Index.css'
import { useStateLocalStorage } from '../../Hooks/useStateLocalStorage'

import servicioCarrito from '../../servicios/carrito'

export function Index() {
  //const [ carrito, setCarrito ] = useState([])
  const [ carrito, setCarrito ] = useStateLocalStorage('carrito', [])

  //const [ carrito, setCarrito ] = useState([
  /* const [ carrito, setCarrito ] = useState(() => [
    {
        "nombre": "Computadora",
        "precio": 200,
        "stock": 15,
        "marca": "Outdoors",
        "categoria": "Bespoke Rubber Keyboard",
        "detalles": "The sleek and wasteful Pizza comes with azure LED lighting for smart functionality",
        "foto": "https://avatars.githubusercontent.com/u/78468257",
        "envio": true,
        cantidad: 3,
        "id": "1"
    },
    {
        "nombre": "Teclado",
        "precio": 345,
        "stock": 77,
        "marca": "Genius",
        "categoria": "PC",
        "detalles": "Color negro",
        "foto": "https://http2.mlstatic.com/D_NQ_NP_823492-MLA80531943441_112024-O.webp",
        "envio": true,
        cantidad: 5,
        "id": "14"
    }        
  ]) */

  function borrarCarrito() {
    console.log('borrarCarrito')

    if(confirm('¿Está seguro que quiere eliminar todos los productos del carrito?')) {
        setCarrito([])
    }
  }


  async function generarPedido() {
      if(confirm('¿Está seguro de generar el pedido?')) {
          const pedido = { fyh: new Date().toLocaleString(), pedido: carrito }

          console.error('Enviar pedido...')
          await servicioCarrito.enviar(pedido)
          console.warn('Pedido recibido!')

          setCarrito([])
      }
  }

  
  function incrementarItem(id) {
    console.log('incrementarItem', id)
    const carritoClon = [...carrito]
    const producto = carritoClon.find(p => p.id == id)
    if(producto.cantidad < producto.stock) {
        producto.cantidad++
        setCarrito(carritoClon)
    }
  }

  function decrementarItem(id) {
    console.log('decrementarItem', id)
    const carritoClon = [...carrito]
    const producto = carritoClon.find(p => p.id == id)
    if(producto.cantidad > 1) {
        producto.cantidad--
        setCarrito(carritoClon)
    }
  }  

  function borrarItem(id) {
    console.log('borrarItem', id)

    if(confirm(`¿Está seguro de borrar el producto de id ${id}?`)) {
      const carritoClon = [...carrito]
      const index = carritoClon.findIndex(p => p.id == id)
      carritoClon.splice(index, 1)
      setCarrito(carritoClon)
    }
  }  

  return (
    <div className="carrito">
        <h1>Carrito de Compras</h1>

        { carrito.length
          ?<>
            <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>nombre</th>
                  <th>precio/unidad</th>
                  <th>stock</th>
                  <th>cantidad</th>
                  <th>marca</th>
                  <th>imagen</th>
                  <th>acciones</th>
                </tr>
              </thead>
              <tbody>
                {
                  carrito.map((producto,i) =>
                    <tr key={i}>
                        <td className="centrar">{producto.id}</td>
                        <td>{producto.nombre}</td>
                        <td className="centrar">${producto.precio}/{producto.unidad}</td>
                        <td className="centrar">{producto.stock}</td>
                        <td className="centrar">
                            {producto.cantidad}
                            <button className="btnIncDec" onClick={
                              () => decrementarItem(producto.id)
                            }>-</button>
                            <button className="btnIncDec" onClick={
                              () => incrementarItem(producto.id)
                            }>+</button>
                        </td>
                        <td>{producto.marca}</td>
                        <td><img width="125px" height="125px" src={producto.imagen} alt={"imagen de " + producto.nombre} /></td>
                        <td>
                            <button className="btnBorrar" onClick={
                              () => borrarItem(producto.id)
                            }>Borrar</button>
                        </td>
                    </tr>              
                  )
                }
              </tbody>
            </table>

            <table className="buttonTable">
              <tr>
                <td align="right">
                  <button onClick={borrarCarrito}>Vaciar Carrito</button>
                </td>
              </tr>
              <tr>
                <td align="center">
                  <button onClick={generarPedido}>Finalizar Compra</button>
                </td>
              </tr>
            </table>

            </div>
          </>
          : <h2>No se encontraron productos en el carrito de compras</h2>
        }
    </div>    
  )
}