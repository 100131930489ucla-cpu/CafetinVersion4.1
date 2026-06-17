export default class Cl_vCafetin {
    ui;
    btnRecargar;
    btnVolver;
    btnProcesar;
    inIdPedido;
    tblPedidos;
    lblTotalGeneral;
    lblCantidadPedidos;
    inCodigoProducto;
    btnBuscarProducto;
    divProductoStats;
    spanTopProductoName;
    spanTopProductoIngreso;
    constructor() {
        this.ui = document.getElementById("cafetin");
        this.btnRecargar = document.getElementById("cafetin_btnRecargar");
        this.btnVolver = document.getElementById("cafetin_btnVolver");
        this.btnProcesar = document.getElementById("cafetin_btnProcesar");
        this.inIdPedido = document.getElementById("cafetin_inIdPedido");
        this.tblPedidos = document.getElementById("cafetin_tblPedidos");
        this.lblTotalGeneral = document.getElementById("cafetin_lblTotalGeneral");
        this.lblCantidadPedidos = document.getElementById("cafetin_lblCantidadPedidos");
        this.inCodigoProducto = document.getElementById("cafetin_inCodigoProducto");
        this.btnBuscarProducto = document.getElementById("cafetin_btnBuscarProducto");
        this.divProductoStats = document.getElementById("cafetin_divProductoStats");
        this.spanTopProductoName = document.getElementById("cafetin_lblTopProductoName");
        this.spanTopProductoIngreso = document.getElementById("cafetin_lblTopProductoIngreso");
    }
    onRecargar(callback) {
        this.btnRecargar.onclick = callback;
    }
    onVolver(callback) {
        this.btnVolver.onclick = callback;
    }
    // ✅ NUEVO: Implementar onProcesarPedido
    onProcesarPedido(callback) {
        this.btnProcesar.onclick = () => {
            const id = this.inIdPedido.value.trim();
            if (id) {
                callback(id);
                this.inIdPedido.value = "";
            }
            else {
                alert("Ingrese un ID de pedido válido");
            }
        };
    }
    onBuscarProducto(callback) {
        this.btnBuscarProducto.onclick = () => {
            const c = this.inCodigoProducto.value.trim();
            if (!c)
                return alert('Ingrese un código');
            callback(c);
        };
    }
    mostrar() {
        this.ui.removeAttribute("hidden");
    }
    ocultar() {
        this.ui.setAttribute("hidden", "true");
    }
    // ✅ MODIFICADO: mostrarPedidos recibe any[] para incluir el id
    mostrarPedidos(pedidos, rate) {
        this.tblPedidos.innerHTML = "";
        if (pedidos.length === 0) {
            this.tblPedidos.innerHTML = `<tr><td colspan="7" class="text-center">No hay pedidos</td></tr>`;
            return;
        }
        for (let i = 0; i < pedidos.length; i++) {
            const p = pedidos[i];
            let productosStr = "";
            for (let j = 0; j < p.productos.length; j++) {
                const prod = p.productos[j];
                const subtotal = prod.cantidad * prod.precioUnitario;
                productosStr += `${prod.nombre} x${prod.cantidad}: ${subtotal}$<br>`;
            }
            productosStr = productosStr.slice(0, -2);
            let pagoStr = p.tipoPago;
            if (p.tipoPago === "PagoMovil") {
                pagoStr = `📱 Pago móvil<br>Ced: ${p.cedula ?? ''}<br>Tel: ${p.telefono ?? ''}<br>Banco: ${p.banco ?? ''}`;
            }
            else if (p.tipoPago === "Tarjeta") {
                pagoStr = `💳 Tarjeta<br>Ref: ${p.referencia ?? ''}`;
            }
            else if (p.tipoPago === "Transferencia") {
                pagoStr = `🏦 Transferencia<br>Ref: ${p.referencia ?? ''}<br>Banco: ${p.banco ?? ''}`;
            }
            const rateUsed = typeof rate === 'number' ? rate : 1;
            const totalUsd = Number(p.total) || 0;
            const totalBs = totalUsd * rateUsed;
            this.tblPedidos.innerHTML += `<tr>
                <td class="text-center"><strong>${p.id}</strong></td>
                <td>${p.cedula ?? ''}</td>
                <td>${p.nombreCliente}</td>
                <td>${pagoStr}</td>
                <td>${productosStr}</td>
                <td class="text-end">$${totalUsd.toFixed(2)}</td>
                <td class="text-end">Bs. ${totalBs.toFixed(2)}</td>
            </tr>`;
        }
    }
    mostrarProductoStats(stats) {
        if (!this.divProductoStats)
            return;
        if (!stats || stats.length === 0) {
            this.divProductoStats.innerHTML = `<div class="text-muted">No hay datos</div>`;
            return;
        }
        let html = `<table class="table table-sm"><thead><tr><th>Código</th><th>Nombre</th><th>Ventas</th><th>Ingreso $</th></tr></thead><tbody>`;
        for (let i = 0; i < stats.length; i++) {
            const s = stats[i];
            html += `<tr><td>${s.codigo}</td><td>${s.nombre}</td><td class="text-end">${s.ventas}</td><td class="text-end">$${s.ingreso.toFixed(2)}</td></tr>`;
        }
        html += `</tbody></table>`;
        this.divProductoStats.innerHTML = html;
    }
    mostrarEstadisticas({ totalGeneral, totalGeneralBs, cantidadPedidos, topProducto }) {
        this.lblTotalGeneral.innerHTML = `$${totalGeneral.toFixed(2)}`;
        if (typeof totalGeneralBs === "number") {
            const el = document.getElementById("cafetin_lblTotalGeneralBs");
            if (el)
                el.innerHTML = `Bs. ${totalGeneralBs.toFixed(2)}`;
        }
        this.lblCantidadPedidos.innerHTML = cantidadPedidos.toString();
        if (this.spanTopProductoName) {
            this.spanTopProductoName.textContent = topProducto && topProducto.nombre ? String(topProducto.nombre) : 'Ningún dato';
        }
        if (this.spanTopProductoIngreso) {
            const ingreso = topProducto && typeof topProducto.ingreso === 'number' ? topProducto.ingreso : 0;
            this.spanTopProductoIngreso.textContent = `$${ingreso.toFixed(2)}`;
        }
    }
    mostrarError() {
        this.tblPedidos.innerHTML = `<tr><td colspan="7" class="text-center text-danger">Error al cargar datos</td></tr>`;
    }
}
//# sourceMappingURL=Cl_vCafetin.js.map