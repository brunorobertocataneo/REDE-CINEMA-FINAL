package br.com.redecinema.dto;

public record CadastroUsuarioRequest(String nome, String cpf, String email, String senha) {
}
