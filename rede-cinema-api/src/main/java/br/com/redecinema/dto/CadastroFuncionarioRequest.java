package br.com.redecinema.dto;

public record CadastroFuncionarioRequest(
    String nome,
    String cpf,
    String email,
    String telefone,
    String unidade,
    String cargo,
    String senha
) {
}
