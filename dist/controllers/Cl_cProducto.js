import Cl_mProducto from "../models/Cl_mProducto.js";
import Cl_sProducto from "../services/Cl_sProducto.js";
export default class Cl_cProducto {
    vista;
    onVolver;
    constructor(vista, onVolver) {
        this.vista = vista;
        this.onVolver = onVolver;
        this.vista.onAgregar(() => this.onAgregar());
        this.vista.onEliminar(() => this.onEliminar());
        this.vista.onVolver(() => this.onVolver());
        this.vista.mostrar();
        this.cargarProductos();
    }
    async cargarDatosPrueba() {
        const productosPrueba = [
            { codigo: "EMP01", nombre: "Empanada", precioUnitario: 1.50, cantidad: 0 },
            { codigo: "JUG01", nombre: "Jugo", precioUnitario: 2.00, cantidad: 0 },
            { codigo: "CAF01", nombre: "Café pequeño", precioUnitario: 1.00, cantidad: 0 },
            { codigo: "CAF02", nombre: "Café grande", precioUnitario: 1.75, cantidad: 0 },
            { codigo: "TOR01", nombre: "Torta", precioUnitario: 2.50, cantidad: 0 },
            { codigo: "AGU01", nombre: "Agua", precioUnitario: 1.00, cantidad: 0 },
            { codigo: "REF01", nombre: "Refresco", precioUnitario: 1.50, cantidad: 0 },
            { codigo: "GAL01", nombre: "Galleta", precioUnitario: 1.25, cantidad: 0 }
        ];
        for (const producto of productosPrueba) {
            await Cl_sProducto.agregar(new Cl_mProducto(producto));
        }
        console.log("✅ Datos de prueba cargados en MockAPI");
    }
    async cargarProductos() {
        let resultado = await Cl_sProducto.obtenerProductos();
        // Si no hay productos, cargar datos de prueba (sin duplicar)
        if (resultado.ok && resultado.tabla.length === 0) {
            await this.cargarDatosPrueba();
            resultado = await Cl_sProducto.obtenerProductos();
        }
        if (resultado.ok) {
            this.vista.mostrarProductos(resultado.tabla);
        }
        else {
            alert("Error al cargar productos");
        }
    }
    async onAgregar() {
        const producto = new Cl_mProducto({
            codigo: this.vista.codigo,
            nombre: this.vista.nombre,
            cantidad: 0,
            precioUnitario: this.vista.precioUnitario
        });
        const resultado = await Cl_sProducto.agregar(producto);
        alert(resultado.mensaje);
        if (resultado.ok) {
            this.vista.limpiar();
            this.cargarProductos();
        }
    }
    async onEliminar() {
        const codigo = this.vista.codigo;
        if (!codigo || codigo.trim() === "") {
            alert("Ingrese un código válido");
            return;
        }
        if (!confirm(`¿Eliminar producto con código ${codigo}?`))
            return;
        const resultado = await Cl_sProducto.eliminarProducto(codigo);
        alert(resultado.mensaje);
        if (resultado.ok) {
            this.vista.limpiar();
            this.cargarProductos();
        }
    }
}
//# sourceMappingURL=Cl_cProducto.js.map