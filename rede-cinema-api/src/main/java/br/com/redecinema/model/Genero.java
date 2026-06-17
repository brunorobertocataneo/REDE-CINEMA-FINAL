package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "GENERO")
public class Genero {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_GENERO")
    private Integer idGenero;

    @Column(name = "NOME_GENERO", nullable = false, unique = true, length = 60)
    private String nomeGenero;

    @ManyToMany(mappedBy = "generos")
    @JsonIgnoreProperties({"generos", "equipe"})
    private Set<Filme> filmes = new HashSet<>();

    public Integer getIdGenero() { return idGenero; }
    public void setIdGenero(Integer idGenero) { this.idGenero = idGenero; }
    public String getNomeGenero() { return nomeGenero; }
    public void setNomeGenero(String nomeGenero) { this.nomeGenero = nomeGenero; }
    public Set<Filme> getFilmes() { return filmes; }
    public void setFilmes(Set<Filme> filmes) { this.filmes = filmes; }
}
