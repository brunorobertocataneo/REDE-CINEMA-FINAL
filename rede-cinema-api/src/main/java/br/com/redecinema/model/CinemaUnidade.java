package br.com.redecinema.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "CINEMA_UNIDADE")
public class CinemaUnidade {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "ID_CINEMA_UNIDADE")
    private Integer idCinemaUnidade;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ID_REDE_CINEMA", nullable = false)
    @JsonIgnoreProperties("unidades")
    private RedeCinema redeCinema;

    @Column(name = "NOME_FANTASIA", nullable = false, length = 100)
    private String nomeFantasia;
    @Column(name = "CNPJ", nullable = false, unique = true, length = 14)
    private String cnpj;
    @Column(name = "LOGRADOURO", nullable = false, length = 120)
    private String logradouro;
    @Column(name = "NUMERO", nullable = false, length = 10)
    private String numero;
    @Column(name = "BAIRRO", nullable = false, length = 80)
    private String bairro;
    @Column(name = "CIDADE", nullable = false, length = 80)
    private String cidade;
    @Column(name = "ESTADO", nullable = false, length = 2)
    private String estado;
    @Column(name = "CEP", nullable = false, length = 8)
    private String cep;

    @OneToMany(mappedBy = "unidade", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("unidade")
    private List<CinemaEmail> emails = new ArrayList<>();

    @OneToMany(mappedBy = "unidade", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("unidade")
    private List<CinemaTelefone> telefones = new ArrayList<>();

    @OneToMany(mappedBy = "unidade", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties("unidade")
    private List<Sala> salas = new ArrayList<>();

    public Integer getIdCinemaUnidade() { return idCinemaUnidade; }
    public void setIdCinemaUnidade(Integer idCinemaUnidade) { this.idCinemaUnidade = idCinemaUnidade; }
    public RedeCinema getRedeCinema() { return redeCinema; }
    public void setRedeCinema(RedeCinema redeCinema) { this.redeCinema = redeCinema; }
    public String getNomeFantasia() { return nomeFantasia; }
    public void setNomeFantasia(String nomeFantasia) { this.nomeFantasia = nomeFantasia; }
    public String getCnpj() { return cnpj; }
    public void setCnpj(String cnpj) { this.cnpj = cnpj; }
    public String getLogradouro() { return logradouro; }
    public void setLogradouro(String logradouro) { this.logradouro = logradouro; }
    public String getNumero() { return numero; }
    public void setNumero(String numero) { this.numero = numero; }
    public String getBairro() { return bairro; }
    public void setBairro(String bairro) { this.bairro = bairro; }
    public String getCidade() { return cidade; }
    public void setCidade(String cidade) { this.cidade = cidade; }
    public String getEstado() { return estado; }
    public void setEstado(String estado) { this.estado = estado; }
    public String getCep() { return cep; }
    public void setCep(String cep) { this.cep = cep; }
    public List<CinemaEmail> getEmails() { return emails; }
    public void setEmails(List<CinemaEmail> emails) { this.emails = emails; }
    public List<CinemaTelefone> getTelefones() { return telefones; }
    public void setTelefones(List<CinemaTelefone> telefones) { this.telefones = telefones; }
    public List<Sala> getSalas() { return salas; }
    public void setSalas(List<Sala> salas) { this.salas = salas; }
}
