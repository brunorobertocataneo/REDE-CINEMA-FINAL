package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "CINEMA_EMAIL", uniqueConstraints = @UniqueConstraint(columnNames = {"ID_CINEMA_UNIDADE", "EMAIL"}))
public class CinemaEmail {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_EMAIL")
    private Integer idEmail;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_CINEMA_UNIDADE", nullable = false)
    @JsonIgnoreProperties({"emails", "telefones", "salas", "redeCinema"})
    private CinemaUnidade unidade;

    @Column(name = "EMAIL", nullable = false, length = 120)
    private String email;
    @Column(name = "TIPO_EMAIL", nullable = false, length = 40)
    private String tipoEmail;

    public Integer getIdEmail() { return idEmail; }
    public void setIdEmail(Integer idEmail) { this.idEmail = idEmail; }
    public CinemaUnidade getUnidade() { return unidade; }
    public void setUnidade(CinemaUnidade unidade) { this.unidade = unidade; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getTipoEmail() { return tipoEmail; }
    public void setTipoEmail(String tipoEmail) { this.tipoEmail = tipoEmail; }
}
