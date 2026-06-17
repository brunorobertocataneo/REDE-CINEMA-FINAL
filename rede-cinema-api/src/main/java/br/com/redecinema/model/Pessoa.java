package br.com.redecinema.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "PESSOA")
public class Pessoa {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_PESSOA")
    private Integer idPessoa;

    @Column(name = "NOME", nullable = false, length = 120)
    private String nome;
    @Column(name = "NACIONALIDADE", nullable = false, length = 60)
    private String nacionalidade;
    @Column(name = "DATA_NASCIMENTO")
    private LocalDate dataNascimento;

    public Integer getIdPessoa() { return idPessoa; }
    public void setIdPessoa(Integer idPessoa) { this.idPessoa = idPessoa; }
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    public String getNacionalidade() { return nacionalidade; }
    public void setNacionalidade(String nacionalidade) { this.nacionalidade = nacionalidade; }
    public LocalDate getDataNascimento() { return dataNascimento; }
    public void setDataNascimento(LocalDate dataNascimento) { this.dataNascimento = dataNascimento; }
}
