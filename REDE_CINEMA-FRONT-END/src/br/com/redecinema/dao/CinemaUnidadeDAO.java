package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.CinemaUnidade;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class CinemaUnidadeDAO {

    public void cadastrar(CinemaUnidade unidade) {

       String sql = "INSERT INTO CINEMA_UNIDADE " +
             "(ID_REDE_CINEMA, CNPJ, NOME_UNIDADE_CINEMA, " +
             "CIDADE, ESTADO, ENDERECO) " +
             "VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, unidade.getIdRedeCinema());
            stmt.setString(2, unidade.getCnpj());
            stmt.setString(3, unidade.getNomeUnidadeCinema());
            stmt.setString(4, unidade.getCidade());
            stmt.setString(5, unidade.getEstado());
            stmt.setString(6, unidade.getEndereco());

            stmt.executeUpdate();

            System.out.println("Unidade cadastrada com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }

    public List<CinemaUnidade> listar() {

        List<CinemaUnidade> unidades = new ArrayList<>();

        String sql = "SELECT * FROM CINEMA_UNIDADE";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {

                CinemaUnidade unidade = new CinemaUnidade();

                unidade.setIdCinemaUnidade(
                        rs.getInt("ID_CINEMA_UNIDADE"));

                unidade.setIdRedeCinema(
                        rs.getInt("ID_REDE_CINEMA"));

                unidade.setCnpj(
                        rs.getString("CNPJ"));

                unidade.setNomeUnidadeCinema(
                        rs.getString("NOME_UNIDADE_CINEMA"));

                unidade.setCidade(
                        rs.getString("CIDADE"));

                unidade.setEstado(
                        rs.getString("ESTADO"));

                unidade.setEndereco(
                        rs.getString("ENDERECO"));

                unidades.add(unidade);
            }

        } catch (SQLException e) {
            System.out.println("Erro: " + e.getMessage());
        }

        return unidades;
    }
}