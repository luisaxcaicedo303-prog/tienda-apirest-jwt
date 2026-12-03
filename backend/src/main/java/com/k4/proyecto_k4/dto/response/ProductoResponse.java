package com.k4.proyecto_k4.dto.response;

import java.math.BigDecimal;

public record ProductoResponse(
        Long id,
        String nombre,
        BigDecimal precioCompra,
        BigDecimal precioVenta
) {
}
