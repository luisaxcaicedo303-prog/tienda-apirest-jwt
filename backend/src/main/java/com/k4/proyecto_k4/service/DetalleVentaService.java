package com.k4.proyecto_k4.service;

import com.k4.proyecto_k4.dto.request.DetalleVentaRequest;
import com.k4.proyecto_k4.dto.response.DetalleVentaResponse;
import com.k4.proyecto_k4.model.DetalleVenta;

import java.util.List;

public interface DetalleVentaService {
    DetalleVentaResponse crear(DetalleVentaRequest dto);
    DetalleVentaResponse actualizar(Long id, DetalleVentaRequest dto);
    void eliminar(Long id);
    List<DetalleVentaResponse> listarTodos();
    DetalleVentaResponse buscarPorId(Long id);
    List<DetalleVentaResponse> buscarPorIdProducto(Long id);
    List<DetalleVentaResponse> buscarPorIdVenta(Long id);
    List<DetalleVentaResponse> filtrarPorCantidadesMenorOIgualQue(Double cantidad);
}
