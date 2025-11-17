import { useEffect, useState } from 'react';
import './Index.css';
import servicioProductos from '../../servicios/productos';

export function Index() {
  
  const defaultForm = {
    nombre: '',
    precio: '',
    stock: '',
    unidad: '',
    marca: '',
    categoria: '',
    descripcion: '',
    imagen: '',
    envio: false
  };

  const [productos, setProductos] = useState([]);
  const [producto, setProducto] = useState(defaultForm);
  const [editarID, setEditarID] = useState(null);

  // Para manejar los errores
  const [errores, setErrores] = useState({});
  const [mensajeOK, setMensajeOK] = useState('');

  useEffect(() => {
    (async () => {
      const productos = await servicioProductos.getAll();
      setProductos(productos);
    })();
  }, []);

  // Función de validación
  const validar = (campo, valor) => {
    if (!valor || (typeof valor === 'string' && valor.trim() === '')) {
      return 'Este campo es obligatorio';
    }
    if ((campo === 'precio' || campo === 'stock') && valor <= 0) {
      return 'El valor debe ser mayor a 0';
    }
    return '';
  };

  /*
  const handleBlur = (campo) => {
    setErrores(prev => ({
      ...prev,
      [campo]: validar(campo, producto[campo])
    }));
  };

  const handleChange = (campo, valor) => {
    setProducto(prev => ({ ...prev, [campo]: valor }));

    if (mensajeOK) setMensajeOK('');

    // Validación en tiempo real para borde
    setErrores(prev => ({
      ...prev,
      [campo]: prev[campo] ? validar(campo, valor) : ''
    }));
  };
  */

  const validarMensaje = (e) => {
    const campo = e.target.name;
    const valor = e.target.type === "checkbox" 
                    ? e.target.checked 
                    : e.target.value;

    setProducto(prev => ({ ...prev, [campo]: valor }));

    if (mensajeOK) setMensajeOK('');

    if (e.type === "blur") {
      setErrores(prev => ({
        ...prev,
        [campo]: validar(campo, valor)
      }));
    }

    if (e.type === "change") {
      setErrores(prev => ({
        ...prev,
        [campo]: prev[campo] ? validar(campo, valor) : ''
      }));
    }
  };

  const agregar = async (e) => {
    e.preventDefault();

    // Validar todos los campos
    const tempErrores = {};
    Object.keys(defaultForm).forEach(campo => {
      if (campo !== 'envio') {
        tempErrores[campo] = validar(campo, producto[campo]);
      }
    });
    setErrores(tempErrores);

    // Si hay errores, no enviar
    const arrErrores = Object.values(tempErrores).some(e => e);
    if (arrErrores) return;

    if (editarID) {
      const actualizado = await servicioProductos.actualizar(editarID, producto);
      const clon = [...productos];
      const index = clon.findIndex(p => p.id === actualizado.id);
      clon.splice(index, 1, actualizado);
      setProductos(clon);
      setEditarID(null);
      setMensajeOK('El producto ha sido actualizado correctamente ✅');
    } else {
      const guardado = await servicioProductos.guardar(producto);
      setProductos(prev => [...prev, guardado]);
      setMensajeOK('El producto ha sido agregado correctamente ✅');
    }

    setProducto(defaultForm);
    setErrores({});
  };

  const borrar = async (id) => {
    if (!confirm(`¿Está seguro de borrar el producto de id ${id}?`)) return;
    const eliminado = await servicioProductos.eliminar(id);
    setProductos(prev => prev.filter(p => p.id !== eliminado.id));
  };

  const editar = (id) => {
    setEditarID(id);
    const p = productos.find(p => p.id === id);
    setProducto(p);
  };

  const cancelar = () => {
    setEditarID(null);
    setProducto(defaultForm);
    setErrores({});
    setMensajeOK('');
  };

  return (
    <div className="alta">
      <h1>Alta de Productos</h1>

      <form className="form" onSubmit={agregar} noValidate>
        {/* Nombre */}
        <div className="input-group">
          <label htmlFor="nombre">Nombre (*)</label>
          <input
            id="nombre"
            name="nombre"
            type="text"
            value={producto.nombre}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.nombre ? 'invalid' : ''}
          />
          {errores.nombre && <div className="error-detail">{errores.nombre}</div>}
        </div>

        {/* Precio */}
        <div className="input-group">
          <label htmlFor="precio">Precio (*)</label>
          <input
            id="precio"
            name="precio"
            type="number"
            value={producto.precio}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.precio ? 'invalid' : ''}
          />
          {errores.precio && <div className="error-detail">{errores.precio}</div>}
        </div>

        {/* Stock */}
        <div className="input-group">
          <label htmlFor="stock">Stock (*)</label>
          <input
            id="stock"
            name="stock"
            type="number"
            value={producto.stock}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.stock ? 'invalid' : ''}
          />
          {errores.stock && <div className="error-detail">{errores.stock}</div>}
        </div>

        {/* Unidad */}
        <div className="input-group">
          <label htmlFor="unidad">Unidad (*)</label>
          <select
            id="unidad"
            name="unidad"
            value={producto.unidad || 'seleccionar'}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.unidad ? 'invalid' : ''}
          >
            <option value="seleccionar" disabled>Seleccionar</option>
            <option value="kg">kg</option>
          </select>
          {errores.unidad && <div className="error-detail">{errores.unidad}</div>}
        </div>

        {/* Marca */}
        <div className="input-group">
          <label htmlFor="marca">Marca (*)</label>
          <input
            id="marca"
            name="marca"
            type="text"
            value={producto.marca}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.marca ? 'invalid' : ''}
          />
          {errores.marca && <div className="error-detail">{errores.marca}</div>}
        </div>

        {/* Categoría */}
        <div className="input-group">
          <label htmlFor="categoria">Categoría (*)</label>
          <input
            id="categoria"
            name="categoria"
            type="text"
            value={producto.categoria}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.categoria ? 'invalid' : ''}
          />
          {errores.categoria && <div className="error-detail">{errores.categoria}</div>}
        </div>

        {/* Descripción */}
        <div className="input-group">
          <label htmlFor="descripcion">Descripción (*)</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={producto.descripcion}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.descripcion ? 'invalid' : ''}
            rows="2"
          />
          {errores.descripcion && <div className="error-detail">{errores.descripcion}</div>}
        </div>

        {/* Foto */}
        <div className="input-group">
          <label htmlFor="imagen">Imagen (*)</label>
          <input
            id="imagen"
            name="imagen"
            type="text"
            value={producto.imagen}
            onChange={e => validarMensaje(e)}
            onBlur={e => validarMensaje(e)}
            className={errores.foto ? 'invalid' : ''}
          />
          {errores.imagen && <div className="error-detail">{errores.imagen}</div>}
        </div>

        {/* Envío */}
        <div className="input-group">
          <input
            id="envio"
            name="envio"
            type="checkbox"
            checked={producto.envio}
            onChange={e => validarMensaje(e)}
          />
          <label htmlFor="envio">Envío</label>
        </div>

        <button className={editarID ? 'btnActualizar' : 'btnAgregar'}>
          {editarID ? 'Actualizar' : 'Agregar'}
        </button>
        {editarID && <button type="button" onClick={cancelar}>Cancelar</button>}

        {/* Mensaje de éxito */}
        {mensajeOK && <div className="mensaje-ok">{mensajeOK}</div>}
      </form>

      <hr/>

      <h1>Lista de productos disponibles</h1>

      { productos.length > 0 &&
        <div className="table-responsive">
        <table>
          <thead>
              <tr>
                  <th>#</th>
                  <th>nombre</th>
                  <th>precio/unidad</th>
                  <th>stock</th>
                  <th>marca</th>
                  <th>categoría</th>
                  <th>descripción</th>
                  <th>imagen</th>
                  <th>envío</th>
                  <th>acciones</th>
              </tr>
          </thead>
          <tbody>
            {
              productos.map((producto, i) => 
                <tr key={i}>
                  <td className="centrar">{producto.id}</td>
                    <td>{producto.nombre}</td>
                    <td className="centrar">${producto.precio}/{producto.unidad}</td>
                    <td className="centrar">{producto.stock}</td>
                    <td>{producto.marca}</td>
                    <td>{producto.categoria}</td>
                    <td>{producto.descripcion}</td>
                    <td><img width="125px" height="125px" src={producto.imagen} alt={"imagen de " + producto.nombre} /></td>
                    <td className="centrar">{producto.envio? 'Si':'No'}</td>
                    <td>
                        <button disabled={editarID} className="borrar-editar btnBorrar" onClick={
                          () => borrar(producto.id)
                        }>Borrar</button>

                        { editarID && (editarID == producto.id)
                          ?<button className="borrar-editar btnCancelar" onClick={
                            () => cancelar(producto.id)
                          }>Cancelar</button>

                          :<button className="borrar-editar btnEditar" onClick={
                            () => editar(producto.id)
                          }>Editar</button>
                        }
                    </td>                
                </tr>
              )
            }
          </tbody>
        </table>
        </div>
      }
      { !productos.length && <h2>No se encontraron productos para mostrar</h2> }
    </div>
  )
}