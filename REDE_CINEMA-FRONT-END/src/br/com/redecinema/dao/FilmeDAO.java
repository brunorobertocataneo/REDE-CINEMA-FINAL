package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Filme;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class FilmeDAO {

    public void cadastrar(Filme filme) {

        String sql = "INSERT INTO FILME " +
                "(TITULO_ORIGINAL, TITULO_BRASIL, DURACAO_MINUTOS, CLASSIFICACAO) " +
                "VALUES (?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, filme.getTituloOriginal());
            stmt.setString(2, filme.getTituloBrasil());
            stmt.setInt(3, filme.getDuracaoMinutos());
            stmt.setString(4, filme.getClassificacao());

            stmt.executeUpdate();

            System.out.println("Filme cadastrado com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar filme: " + e.getMessage());
        }
    }

    public List<Filme> listar() {

        List<Filme> filmes = new ArrayList<>();

        String sql = "SELECT * FROM FILME";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {

                Filme filme = new Filme();

                filme.setIdFilme(rs.getInt("ID_FILME"));
                filme.setTituloOriginal(rs.getString("TITULO_ORIGINAL"));
                filme.setTituloBrasil(rs.getString("TITULO_BRASIL"));
                filme.setDuracaoMinutos(rs.getInt("DURACAO_MINUTOS"));
                filme.setClassificacao(rs.getString("CLASSIFICACAO"));

                filmes.add(filme);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar filmes: " + e.getMessage());
        }

        return filmes;
    }
}