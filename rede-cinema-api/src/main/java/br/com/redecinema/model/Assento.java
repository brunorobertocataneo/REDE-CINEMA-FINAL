package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "ASSENTO", uniqueConstraints = @UniqueConstraint(columnNames = {"ID_SALA", "FILEIRA", "NUMERO_ASSENTO"}))
public class Assento {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_ASSENTO")
    private Integer idAssento;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_SALA", nullable = false)
    @JsonIgnoreProperties({"assentos", "unidade"})
    private Sala sala;

    @Column(name = "FILEIRA", nullable = false, length = 5)
    private String fila;
    @Column(name = "NUMERO_ASSENTO", nullable = false)
    private Integer numero;
    @Column(name = "TIPO_ASSENTO", nullable = false, length = 30)
    private String tipoAssento = "Comum";
    @Column(name = "ATIVO", nullable = false)
    private Boolean ativo = true;

    public Integer getIdAssento() { return idAssento; }
    public void setIdAssento(Integer idAssento) { this.idAssento = idAssento; }
    public Sala getSala() { return sala; }
    public void setSala(Sala sala) { this.sala = sala; }
    public String getFila() { return fila; }
    public void setFila(String fila) { this.fila = fila; }
    public Integer getNumero() { return numero; }
    public void setNumero(Integer numero) { this.numero = numero; }
    public String getTipoAssento() { return tipoAssento; }
    public void setTipoAssento(String tipoAssento) { this.tipoAssento = tipoAssento; }
    public Boolean getAtivo() { return ativo; }
    public void setAtivo(Boolean ativo) { this.ativo = ativo; }
}


