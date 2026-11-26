package br.com.redecinema.model;

public class Filme {

    private int idFilme;
    private String tituloOriginal;
    private String tituloBrasil;
    private int duracaoMinutos;
    private String classificacao;

    public int getIdFilme() {
        return idFilme;
    }

    public void setIdFilme(int idFilme) {
        this.idFilme = idFilme;
    }

    public String getTituloOriginal() {
        return tituloOriginal;
    }

    public void setTituloOriginal(String tituloOriginal) {
        this.tituloOriginal = tituloOriginal;
    }

    public String getTituloBrasil() {
        return tituloBrasil;
    }

    public void setTituloBrasil(String tituloBrasil) {
        this.tituloBrasil = tituloBrasil;
    }

    public int getDuracaoMinutos() {
        return duracaoMinutos;
    }

    public void setDuracaoMinutos(int duracaoMinutos) {
        this.duracaoMinutos = duracaoMinutos;
    }

    public String getClassificacao() {
        return classificacao;
    }

    public void setClassificacao(String classificacao) {
        this.classificacao = classificacao;
    }
}