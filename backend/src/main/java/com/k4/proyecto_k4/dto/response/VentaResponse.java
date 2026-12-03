package com.k4.proyecto_k4.dto.response;

import java.math.BigDecimal;
import java.util.Date;

public record VentaResponse(
        Long id,
        Date fecha,
        BigDecimal total
) {
}
