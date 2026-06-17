import I_vCafetin from "../interfaces/I_vCafetin.js";
import Cl_mCafetin from "../models/Cl_mCafetin.js";
import Cl_sPedido from "../services/Cl_sPedido.js";

export default class Cl_cCafetin {
    private vista: I_vCafetin;
    private modelo: Cl_mCafetin;
    private onVolver: () => void;
    // Tasa de conversión USD -> Bs (por defecto 1). Cambiar según sea necesario.
    private readonly dolarToBs: number = 1;

    constructor(vista: I_vCafetin, onVolver: () => void) {
        this.vista = vista;
        this.modelo = new Cl_mCafetin();
        this.onVolver = onVolver;
        this.vista.onRecargar(() => this.cargarPantalla());
        this.vista.onVolver(() => this.onVolver());
        this.vista.onProcesarPedido((id: string) => this.procesarPedido(id));  // ← NUEVO
        this.vista.onBuscarProducto((codigo: string) => this.buscarProductoStats(codigo));
        this.vista.mostrar();
        this.cargarPantalla();
    }

    private async cargarPantalla(): Promise<void> {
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
    private async procesarPedido(id: string): Promise<void> {
        if (!id || id.trim() === "") {
            alert("Ingrese un ID de pedido válido");
            return;
        }
        
        if (!confirm(`¿Procesar (eliminar) el pedido con ID ${id}?`)) return;
        
        const resultado = await Cl_sPedido.procesarPedido(id);
        alert(resultado.mensaje);
        
        if (resultado.ok) {
            await this.cargarPantalla();
        }
    }

    private buscarProductoStats(codigo: string): void {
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