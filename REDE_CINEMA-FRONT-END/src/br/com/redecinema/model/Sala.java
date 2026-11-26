package br.com.redecinema.model;

public class Sala {

    private int idSala;
    private int idCinemaUnidade;
    private int numeroSala;
    private int capacidade;
    private String tipoSala;

    public int getIdSala() {
        return idSala;
    }

    public void setIdSala(int idSala) {
        this.idSala = idSala;
    }

    public int getIdCinemaUnidade() {
        return idCinemaUnidade;
    }

    public void setIdCinemaUnidade(int idCinemaUnidade) {
        this.idCinemaUnidade = idCinemaUnidade;
    }

    public int getNumeroSala() {
        return numeroSala;
    }

    public void setNumeroSala(int numeroSala) {
        this.numeroSala = numeroSala;
    }

    public int getCapacidade() {
        return capacidade;
    }

    public void setCapacidade(int capacidade) {
        this.capacidade = capacidade;
    }

    public String getTipoSala() {
        return tipoSala;
    }

    public void setTipoSala(String tipoSala) {
        this.tipoSala = tipoSala;
    }
}