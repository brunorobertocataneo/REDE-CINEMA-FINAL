package br.com.redecinema.dto;

import br.com.redecinema.model.Usuario;

public record UsuarioResponse(Integer idUsuario, String nome, String email) {
    public static UsuarioResponse from(Usuario usuario) {
        return new UsuarioResponse(usuario.getIdUsuario(), usuario.getNomeCompleto(), usuario.getLogin());
    }
}
