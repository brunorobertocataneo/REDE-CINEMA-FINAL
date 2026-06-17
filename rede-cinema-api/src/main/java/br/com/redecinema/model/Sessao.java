package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "SESSAO")
public class Sessao {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_SESSAO")
    private Integer idSessao;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_FILME", nullable = false)
    @JsonIgnoreProperties({"equipe"})
    private Filme filme;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_SALA", nullable = false)
    @JsonIgnoreProperties({"assentos"})
    private Sala sala;

    @Column(name = "INICIO", nullable = false)
    private LocalDateTime inicio;
    @Column(name = "FIM", nullable = false)
    private LocalDateTime fim;
    @Column(name = "VALOR_BASE", nullable = false, precision = 10, scale = 2)
    private BigDecimal valorBase;
    @Column(name = "IDIOMA", nullable = false, length = 30)
    private String idioma;
    @Column(name = "TIPO_EXIBICAO", nullable = false, length = 20)
    private String tipoExibicao;
    @Column(name = "STATUS_SESSAO", nullable = false, length = 20)
    private String statusSessao = "Aberta";

    public Integer getIdSessao() { return idSessao; }
    public void setIdSessao(Integer idSessao) { this.idSessao = idSessao; }
    public Filme getFilme() { return filme; }
    public void setFilme(Filme filme) { this.filme = filme; }
    public Sala getSala() { return sala; }
    public void setSala(Sala sala) { this.sala = sala; }
    public LocalDateTime getInicio() { return inicio; }
    public void setInicio(LocalDateTime inicio) { this.inicio = inicio; }
    public LocalDateTime getFim() { return fim; }
    public void setFim(LocalDateTime fim) { this.fim = fim; }
    public BigDecimal getValorBase() { return valorBase; }
    public void setValorBase(BigDecimal valorBase) { this.valorBase = valorBase; }
    public String getIdioma() { return idioma; }
    public void setIdioma(String idioma) { this.idioma = idioma; }
    public String getTipoExibicao() { return tipoExibicao; }
    public void setTipoExibicao(String tipoExibicao) { this.tipoExibicao = tipoExibicao; }
    public String getStatusSessao() { return statusSessao; }
    public void setStatusSessao(String statusSessao) { this.statusSessao = statusSessao; }
}
