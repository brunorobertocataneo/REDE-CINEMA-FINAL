package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "CINEMA_TELEFONE", uniqueConstraints = @UniqueConstraint(columnNames = {"ID_CINEMA_UNIDADE", "NUMERO"}))
public class CinemaTelefone {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_TELEFONE")
    private Integer idTelefone;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_CINEMA_UNIDADE", nullable = false)
    @JsonIgnoreProperties({"emails", "telefones", "salas", "redeCinema"})
    private CinemaUnidade unidade;

    @Column(name = "NUMERO", nullable = false, length = 20)
    private String numero;
    @Column(name = "TIPO_TELEFONE", nullable = false, length = 40)
    private String tipoTelefone;

    public Integer getIdTelefone() { return idTelefone; }
    public void setIdTelefone(Integer idTelefone) { this.idTelefone = idTelefone; }
    public CinemaUnidade getUnidade() { return unidade; }
    public void setUnidade(CinemaUnidade unidade) { this.unidade = unidade; }
    public String getNumero() { return numero; }
    public void setNumero(String numero) { this.numero = numero; }
    public String getTipoTelefone() { return tipoTelefone; }
    public void setTipoTelefone(String tipoTelefone) { this.tipoTelefone = tipoTelefone; }
}
