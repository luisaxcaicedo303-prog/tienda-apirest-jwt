package com.k4.proyecto_k4.dto.response;

import java.math.BigDecimal;

public record DetalleVentaResponse(
        Long id,
        VentaResponse venta,
        ProductoResponse producto,
        Double cantidad,
        BigDecimal subtotal
) {
}
