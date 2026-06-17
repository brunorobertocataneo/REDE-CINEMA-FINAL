package br.com.redecinema.dto;

import java.math.BigDecimal;

public record IngressoRequest(Integer idSessao, Integer idAssento, Integer idUsuario, BigDecimal valorPago) {
}
