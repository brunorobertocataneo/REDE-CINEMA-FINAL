package br.com.redecinema.model;

import java.sql.Date;
import java.sql.Time;
import java.math.BigDecimal;

public class Sessao {

    private int idSessao;
    private int idSala;
    private int idFilme;
    private Date dataSessao;
    private Time horarioSessao;
    private BigDecimal valorIngresso;
    private String idioma;
    private String tipoExibicao;

    public int getIdSessao() {
        return idSessao;
    }

    public void setIdSessao(int idSessao) {
        this.idSessao = idSessao;
    }

    public int getIdSala() {
        return idSala;
    }

    public void setIdSala(int idSala) {
        this.idSala = idSala;
    }

    public int getIdFilme() {
        return idFilme;
    }

    public void setIdFilme(int idFilme) {
        this.idFilme = idFilme;
    }

    public Date getDataSessao() {
        return dataSessao;
    }

    public void setDataSessao(Date dataSessao) {
        this.dataSessao = dataSessao;
    }

    public Time getHorarioSessao() {
        return horarioSessao;
    }

    public void setHorarioSessao(Time horarioSessao) {
        this.horarioSessao = horarioSessao;
    }

    public BigDecimal getValorIngresso() {
        return valorIngresso;
    }

    public void setValorIngresso(BigDecimal valorIngresso) {
        this.valorIngresso = valorIngresso;
    }

    public String getIdioma() {
        return idioma;
    }

    public void setIdioma(String idioma) {
        this.idioma = idioma;
    }

    public String getTipoExibicao() {
        return tipoExibicao;
    }

    public void setTipoExibicao(String tipoExibicao) {
        this.tipoExibicao = tipoExibicao;
    }
}