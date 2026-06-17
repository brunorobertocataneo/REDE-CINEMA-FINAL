package br.com.redecinema.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record SessaoRequest(
    Integer idFilme,
    Integer idSala,
    LocalDateTime inicio,
    LocalDateTime fim,
    BigDecimal valorBase,
    String idioma,
    String tipoExibicao,
    String statusSessao
) {}
