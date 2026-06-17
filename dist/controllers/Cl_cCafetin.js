import Cl_mCafetin from "../models/Cl_mCafetin.js";
import Cl_sPedido from "../services/Cl_sPedido.js";
export default class Cl_cCafetin {
    vista;
    modelo;
    onVolver;
    // Tasa de conversión USD -> Bs (por defecto 1). Cambiar según sea necesario.
    dolarToBs = 1;
    constructor(vista, onVolver) {
        this.vista = vista;
        this.modelo = new Cl_mCafetin();
        this.onVolver = onVolver;
        this.vista.onRecargar(() => this.cargarPantalla());
        this.vista.onVolver(() => this.onVolver());
        this.vista.onProcesarPedido((id) => this.procesarPedido(id)); // ← NUEVO
        this.vista.onBuscarProducto((codigo) => this.buscarProductoStats(codigo));
        this.vista.mostrar();
        this.cargarPantalla();
    }
    async cargarPantalla() {
        const resultado = await Cl_sPedido.obtenerPedidos();
        if (!resultado.ok) {
            this.vista.mostrarError();
            return;
        }
        // Guardar en el modelo (sin IDs)
        this.modelo.setPedidos(resultado.tabla);
        // Pasar los datos crudos (con ID) a la vista (incluye columna Bs)
        this.vista.mostrarPedidos(resultado.tabla, this.dolarToBs);
        this.vista.mostrarEstadisticas({
            totalGeneral: this.modelo.totalGeneral(),
            totalGeneralBs: this.modelo.totalGeneralBs(this.dolarToBs),
            cantidadPedidos: this.modelo.cantidadPedidos(),
            topProducto: this.modelo.topProducto()
        });
    }
    // ✅ NUEVO MÉTODO: Procesar (eliminar) pedido
    async procesarPedido(id) {
        if (!id || id.trim() === "") {
            alert("Ingrese un ID de pedido válido");
            return;
        }
        if (!confirm(`¿Procesar (eliminar) el pedido con ID ${id}?`))
            return;
        const resultado = await Cl_sPedido.procesarPedido(id);
        alert(resultado.mensaje);
        if (resultado.ok) {
            await this.cargarPantalla();
        }
    }
    buscarProductoStats(codigo) {
        const stats = this.modelo.getProductoStatsByCodigo(codigo);
        // Si no hay ventas y no hay nombre, consideramos que el código no existe en los pedidos
        if (!stats || (Number(stats.ventas) === 0 && (!stats.nombre || stats.nombre === ''))) {
            alert(`producto no encontrado en los pedidos: ${codigo}`);
            return;
        }
        // En la vista mostramos un arreglo (consistencia con mostrarProductoStats)
        this.vista.mostrarProductoStats([stats]);
    }
}
//# sourceMappingURL=Cl_cCafetin.js.map