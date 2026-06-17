package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "FILME_PESSOA_FUNCAO")
public class FilmePessoaFuncao {
    @EmbeddedId
    private FilmePessoaFuncaoId id = new FilmePessoaFuncaoId();

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("idFilme")
    @JoinColumn(name = "ID_FILME")
    @JsonIgnoreProperties({"generos", "equipe"})
    private Filme filme;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("idPessoa")
    @JoinColumn(name = "ID_PESSOA")
    private Pessoa pessoa;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("idFuncao")
    @JoinColumn(name = "ID_FUNCAO")
    private Funcao funcao;

    @Column(name = "PERSONAGEM", length = 120)
    private String personagem;

    public FilmePessoaFuncaoId getId() { return id; }
    public void setId(FilmePessoaFuncaoId id) { this.id = id; }
    public Filme getFilme() { return filme; }
    public void setFilme(Filme filme) { this.filme = filme; }
    public Pessoa getPessoa() { return pessoa; }
    public void setPessoa(Pessoa pessoa) { this.pessoa = pessoa; }
    public Funcao getFuncao() { return funcao; }
    public void setFuncao(Funcao funcao) { this.funcao = funcao; }
    public String getPersonagem() { return personagem; }
    public void setPersonagem(String personagem) { this.personagem = personagem; }
}
