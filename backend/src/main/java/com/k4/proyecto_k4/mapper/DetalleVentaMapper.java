package com.k4.proyecto_k4.mapper;

import com.k4.proyecto_k4.dto.request.DetalleVentaRequest;
import com.k4.proyecto_k4.dto.response.DetalleVentaResponse;
import com.k4.proyecto_k4.dto.response.ProductoResponse;
import com.k4.proyecto_k4.dto.response.VentaResponse;
import com.k4.proyecto_k4.model.DetalleVenta;
import com.k4.proyecto_k4.model.Producto;
import com.k4.proyecto_k4.model.Venta;
import org.springframework.stereotype.Component;

@Component
public class DetalleVentaMapper {
    public DetalleVentaResponse entityToDto(DetalleVenta detalleVenta, VentaResponse ventaDto, ProductoResponse productoDto){
        if(detalleVenta==null) return null;
        return new DetalleVentaResponse(
                detalleVenta.getId(),
                ventaDto,
                productoDto,
                detalleVenta.getCantidad(),
                detalleVenta.getSubtotal()
        );
    }
    public DetalleVenta  dtoToEntity(DetalleVentaRequest  dto, Producto producto, Venta venta){
        if(dto==null || producto==null || venta==null) return null;
        DetalleVenta dv=new DetalleVenta();
        dv.setVenta(venta);
        dv.setProducto(producto);
        dv.setCantidad(dto.cantidad());
        dv.setSubtotal(dto.subtotal());
        return dv;
    }
    public void updateEntityToDto(DetalleVenta dv, DetalleVentaRequest dto, Venta venta, Producto producto){
        if(dto==null || venta==null || dv==null || producto==null) return;
        dv.setVenta(venta);
        dv.setProducto(producto);
        dv.setCantidad(dto.cantidad());
        dv.setSubtotal(dto.subtotal());
    }
}
