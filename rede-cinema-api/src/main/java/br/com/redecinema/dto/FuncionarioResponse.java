package br.com.redecinema.dto;

import br.com.redecinema.model.Funcionario;

public record FuncionarioResponse(Integer idFuncionario, String nome, String cpf, String email, String telefone, String unidade, String cargo) {
    public static FuncionarioResponse from(Funcionario funcionario) {
        return new FuncionarioResponse(
            funcionario.getIdFuncionario(),
            funcionario.getNomeCompleto(),
            funcionario.getCpf(),
            funcionario.getEmail(),
            funcionario.getTelefone(),
            funcionario.getUnidade(),
            funcionario.getCargo()
        );
    }
}
