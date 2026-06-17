package br.com.redecinema.model;

import jakarta.persistence.*;

@Entity
@Table(name = "FUNCAO")
public class Funcao {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_FUNCAO")
    private Integer idFuncao;

    @Column(name = "NOME_FUNCAO", nullable = false, unique = true, length = 60)
    private String nomeFuncao;

    public Integer getIdFuncao() { return idFuncao; }
    public void setIdFuncao(Integer idFuncao) { this.idFuncao = idFuncao; }
    public String getNomeFuncao() { return nomeFuncao; }
    public void setNomeFuncao(String nomeFuncao) { this.nomeFuncao = nomeFuncao; }
}
