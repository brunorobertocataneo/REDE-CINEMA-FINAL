package br.com.redecinema.model;

public class CinemaUnidade {

    private int idCinemaUnidade;
    private int idRedeCinema;
    private String cnpj;
    private String nomeUnidadeCinema;
    private String cidade;
    private String estado;
    private String endereco;

    public int getIdCinemaUnidade() {
        return idCinemaUnidade;
    }

    public void setIdCinemaUnidade(int idCinemaUnidade) {
        this.idCinemaUnidade = idCinemaUnidade;
    }

    public int getIdRedeCinema() {
        return idRedeCinema;
    }

    public void setIdRedeCinema(int idRedeCinema) {
        this.idRedeCinema = idRedeCinema;
    }

    public String getCnpj() {
        return cnpj;
    }

    public void setCnpj(String cnpj) {
        this.cnpj = cnpj;
    }

    public String getNomeUnidadeCinema() {
        return nomeUnidadeCinema;
    }

    public void setNomeUnidadeCinema(String nomeUnidadeCinema) {
        this.nomeUnidadeCinema = nomeUnidadeCinema;
    }

    public String getCidade() {
        return cidade;
    }

    public void setCidade(String cidade) {
        this.cidade = cidade;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }
}