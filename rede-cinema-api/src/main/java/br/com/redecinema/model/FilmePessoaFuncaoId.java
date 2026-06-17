package br.com.redecinema.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class FilmePessoaFuncaoId implements Serializable {
    @Column(name = "ID_FILME") private Integer idFilme;
    @Column(name = "ID_PESSOA") private Integer idPessoa;
    @Column(name = "ID_FUNCAO") private Integer idFuncao;

    public FilmePessoaFuncaoId() {}
    public FilmePessoaFuncaoId(Integer idFilme, Integer idPessoa, Integer idFuncao) {
        this.idFilme = idFilme;
        this.idPessoa = idPessoa;
        this.idFuncao = idFuncao;
    }
    public Integer getIdFilme() { return idFilme; }
    public void setIdFilme(Integer idFilme) { this.idFilme = idFilme; }
    public Integer getIdPessoa() { return idPessoa; }
    public void setIdPessoa(Integer idPessoa) { this.idPessoa = idPessoa; }
    public Integer getIdFuncao() { return idFuncao; }
    public void setIdFuncao(Integer idFuncao) { this.idFuncao = idFuncao; }
    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof FilmePessoaFuncaoId that)) return false;
        return Objects.equals(idFilme, that.idFilme) && Objects.equals(idPessoa, that.idPessoa) && Objects.equals(idFuncao, that.idFuncao);
    }
    @Override public int hashCode() { return Objects.hash(idFilme, idPessoa, idFuncao); }
}
