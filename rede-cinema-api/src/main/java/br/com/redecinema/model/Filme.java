package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "FILME")
public class Filme {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_FILME")
    private Integer idFilme;

    @Column(name = "TITULO_ORIGINAL", nullable = false, length = 150)
    private String tituloOriginal;
    @Column(name = "TITULO_BRASIL", nullable = false, length = 150)
    private String tituloBrasil;
    @Column(name = "DURACAO_MINUTOS", nullable = false)
    private Integer duracaoMinutos;
    @Column(name = "CLASSIFICACAO_INDICATIVA", nullable = false, length = 10)
    private String classificacaoIndicativa;
    @Column(name = "SINOPSE", length = 1000)
    private String sinopse;

    @Column(name = "IMAGEM_POSTER", length = 255)
    private String imagemPoster;

    @Column(name = "IMAGEM_DESTAQUE", length = 255)
    private String imagemDestaque;

    @Column(name = "GENERO_DESCRICAO", length = 120)
    private String generoDescricao;

    @Column(name = "DISTRIBUIDORA", length = 120)
    private String distribuidora;

    @Column(name = "DIRECAO", length = 255)
    private String direcao;

    @Column(name = "ROTEIRO", length = 255)
    private String roteiro;

    @Column(name = "ELENCO", length = 500)
    private String elenco;

    @ManyToMany
    @JoinTable(name = "FILME_GENERO", joinColumns = @JoinColumn(name = "ID_FILME"), inverseJoinColumns = @JoinColumn(name = "ID_GENERO"))
    @JsonIgnoreProperties("filmes")
    private Set<Genero> generos = new HashSet<>();

    @OneToMany(mappedBy = "filme", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("filme")
    private List<FilmePessoaFuncao> equipe = new ArrayList<>();

    public Integer getIdFilme() { return idFilme; }
    public void setIdFilme(Integer idFilme) { this.idFilme = idFilme; }
    public String getTituloOriginal() { return tituloOriginal; }
    public void setTituloOriginal(String tituloOriginal) { this.tituloOriginal = tituloOriginal; }
    public String getTituloBrasil() { return tituloBrasil; }
    public void setTituloBrasil(String tituloBrasil) { this.tituloBrasil = tituloBrasil; }
    public Integer getDuracaoMinutos() { return duracaoMinutos; }
    public void setDuracaoMinutos(Integer duracaoMinutos) { this.duracaoMinutos = duracaoMinutos; }
    public String getClassificacaoIndicativa() { return classificacaoIndicativa; }
    public void setClassificacaoIndicativa(String classificacaoIndicativa) { this.classificacaoIndicativa = classificacaoIndicativa; }
    public String getSinopse() { return sinopse; }
    public void setSinopse(String sinopse) { this.sinopse = sinopse; }
    public String getImagemPoster() { return imagemPoster; }
    public void setImagemPoster(String imagemPoster) { this.imagemPoster = imagemPoster; }
    public String getImagemDestaque() { return imagemDestaque; }
    public void setImagemDestaque(String imagemDestaque) { this.imagemDestaque = imagemDestaque; }
    public String getGeneroDescricao() { return generoDescricao; }
    public void setGeneroDescricao(String generoDescricao) { this.generoDescricao = generoDescricao; }
    public String getDistribuidora() { return distribuidora; }
    public void setDistribuidora(String distribuidora) { this.distribuidora = distribuidora; }
    public String getDirecao() { return direcao; }
    public void setDirecao(String direcao) { this.direcao = direcao; }
    public String getRoteiro() { return roteiro; }
    public void setRoteiro(String roteiro) { this.roteiro = roteiro; }
    public String getElenco() { return elenco; }
    public void setElenco(String elenco) { this.elenco = elenco; }
    public Set<Genero> getGeneros() { return generos; }
    public void setGeneros(Set<Genero> generos) { this.generos = generos; }
    public List<FilmePessoaFuncao> getEquipe() { return equipe; }
    public void setEquipe(List<FilmePessoaFuncao> equipe) { this.equipe = equipe; }
}

