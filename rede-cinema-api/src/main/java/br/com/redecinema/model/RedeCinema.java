package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "REDE_CINEMA")
public class RedeCinema {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_REDE_CINEMA")
    private Integer idRedeCinema;

    @Column(name = "NOME_REDE", nullable = false, length = 100)
    private String nomeRede;

    @Column(name = "CNPJ", nullable = false, unique = true, length = 14)
    private String cnpj;

    @OneToMany(mappedBy = "redeCinema", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("redeCinema")
    private List<CinemaUnidade> unidades = new ArrayList<>();

    public Integer getIdRedeCinema() { return idRedeCinema; }
    public void setIdRedeCinema(Integer idRedeCinema) { this.idRedeCinema = idRedeCinema; }
    public String getNomeRede() { return nomeRede; }
    public void setNomeRede(String nomeRede) { this.nomeRede = nomeRede; }
    public String getCnpj() { return cnpj; }
    public void setCnpj(String cnpj) { this.cnpj = cnpj; }
    public List<CinemaUnidade> getUnidades() { return unidades; }
    public void setUnidades(List<CinemaUnidade> unidades) { this.unidades = unidades; }
}
