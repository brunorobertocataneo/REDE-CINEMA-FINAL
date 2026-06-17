package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "SALA", uniqueConstraints = @UniqueConstraint(columnNames = {"ID_CINEMA_UNIDADE", "NUMERO_SALA"}))
public class Sala {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_SALA")
    private Integer idSala;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_CINEMA_UNIDADE", nullable = false)
    @JsonIgnoreProperties({"salas", "emails", "telefones"})
    private CinemaUnidade unidade;

    @Column(name = "NUMERO_SALA", nullable = false)
    private Integer numeroSala;
    @Column(name = "CAPACIDADE", nullable = false)
    private Integer capacidade;
    @Column(name = "TIPO_SALA", nullable = false, length = 30)
    private String tipoSala;
    @Column(name = "ATIVA", nullable = false)
    private Boolean ativa = true;

    @OneToMany(mappedBy = "sala", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("sala")
    private List<Assento> assentos = new ArrayList<>();

    public Integer getIdSala() { return idSala; }
    public void setIdSala(Integer idSala) { this.idSala = idSala; }
    public CinemaUnidade getUnidade() { return unidade; }
    public void setUnidade(CinemaUnidade unidade) { this.unidade = unidade; }
    public Integer getNumeroSala() { return numeroSala; }
    public void setNumeroSala(Integer numeroSala) { this.numeroSala = numeroSala; }
    public Integer getCapacidade() { return capacidade; }
    public void setCapacidade(Integer capacidade) { this.capacidade = capacidade; }
    public String getTipoSala() { return tipoSala; }
    public void setTipoSala(String tipoSala) { this.tipoSala = tipoSala; }
    public Boolean getAtiva() { return ativa; }
    public void setAtiva(Boolean ativa) { this.ativa = ativa; }
    public List<Assento> getAssentos() { return assentos; }
    public void setAssentos(List<Assento> assentos) { this.assentos = assentos; }
}
