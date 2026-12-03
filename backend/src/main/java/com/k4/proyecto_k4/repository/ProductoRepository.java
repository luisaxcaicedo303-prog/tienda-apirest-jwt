package com.k4.proyecto_k4.repository;

import com.k4.proyecto_k4.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findByNombre(String nombre);
    List<Producto> findByPrecioVentaGreaterThanEqual(BigDecimal precio);
    List<Producto> findByPrecioVentaLessThanEqual(BigDecimal precio);
    List<Producto> findByPrecioVentaBetween(BigDecimal precio1, BigDecimal precio2);
    List<Producto> findByNombreAndPrecioVentaGreaterThanEqual(String nombre, BigDecimal precio);

}
