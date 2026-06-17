package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "INGRESSO", uniqueConstraints = @UniqueConstraint(columnNames = {"ID_SESSAO", "ID_ASSENTO"}))
public class Ingresso {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_INGRESSO")
    private Integer idIngresso;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_SESSAO", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer"})
    private Sessao sessao;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_ASSENTO", nullable = false)
    @JsonIgnoreProperties({"sala", "hibernateLazyInitializer"})
    private Assento assento;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_USUARIO")
    @JsonIgnoreProperties({"senhaHash", "hibernateLazyInitializer"})
    private Usuario usuario;

    @Column(name = "VALOR_PAGO", nullable = false, precision = 10, scale = 2)
    private BigDecimal valorPago;
    @Column(name = "DATA_COMPRA", nullable = false)
    private LocalDateTime dataCompra = LocalDateTime.now();
    @Column(name = "STATUS_INGRESSO", nullable = false, length = 20)
    private String statusIngresso = "Vendido";

    public Integer getIdIngresso() { return idIngresso; }
    public void setIdIngresso(Integer idIngresso) { this.idIngresso = idIngresso; }
    public Sessao getSessao() { return sessao; }
    public void setSessao(Sessao sessao) { this.sessao = sessao; }
    public Assento getAssento() { return assento; }
    public void setAssento(Assento assento) { this.assento = assento; }
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    public BigDecimal getValorPago() { return valorPago; }
    public void setValorPago(BigDecimal valorPago) { this.valorPago = valorPago; }
    public LocalDateTime getDataCompra() { return dataCompra; }
    public void setDataCompra(LocalDateTime dataCompra) { this.dataCompra = dataCompra; }
    public String getStatusIngresso() { return statusIngresso; }
    public void setStatusIngresso(String statusIngresso) { this.statusIngresso = statusIngresso; }
}
