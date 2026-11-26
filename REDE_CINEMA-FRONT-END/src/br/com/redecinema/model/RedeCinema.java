package br.com.redecinema.model;

public class RedeCinema {
    
    private int idRedeCinema;
    private String cnpj;
    private String nomeRede;

    public int getIdRedeCinema(){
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

    public String getNomeRede() {
        return nomeRede;
    }

    public void setNomeRede(String nomeRede) {
        this.nomeRede = nomeRede;
    }
}
