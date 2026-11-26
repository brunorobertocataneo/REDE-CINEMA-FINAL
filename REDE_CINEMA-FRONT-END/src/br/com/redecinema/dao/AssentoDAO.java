package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Assento;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class AssentoDAO {

    public void cadastrar(Assento assento) {
        String sql = "INSERT INTO ASSENTO "
                + "(ID_SALA, FILEIRA, NUMERO_ASSENTO, TIPO_ASSENTO) "
                + "VALUES (?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, assento.getIdSala());
            stmt.setString(2, assento.getFileira());
            stmt.setInt(3, assento.getNumeroAssento());
            stmt.setString(4, assento.getTipoAssento());

            stmt.executeUpdate();
            System.out.println("Assento cadastrado com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar assento: " + e.getMessage());
        }
    }

    public List<Assento> listar() {
        List<Assento> assentos = new ArrayList<>();

        String sql = "SELECT * FROM ASSENTO";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                Assento assento = new Assento();

                assento.setIdAssento(rs.getInt("ID_ASSENTO"));
                assento.setIdSala(rs.getInt("ID_SALA"));
                assento.setFileira(rs.getString("FILEIRA"));
                assento.setNumeroAssento(rs.getInt("NUMERO_ASSENTO"));
                assento.setTipoAssento(rs.getString("TIPO_ASSENTO"));

                assentos.add(assento);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar assentos: " + e.getMessage());
        }

        return assentos;
    }

    public List<Assento> listarDisponiveisPorSessao(int idSessao) {
        List<Assento> assentos = new ArrayList<>();

        String sql = "SELECT a.* FROM ASSENTO a "
                + "INNER JOIN SESSAO s ON a.ID_SALA = s.ID_SALA "
                + "WHERE s.ID_SESSAO = ? "
                + "AND a.ID_ASSENTO NOT IN ( "
                + "SELECT i.ID_ASSENTO FROM INGRESSO i "
                + "WHERE i.ID_SESSAO = ? "
                + "AND i.STATUS_INGRESSO = 'Vendido')";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, idSessao);
            stmt.setInt(2, idSessao);

            ResultSet rs = stmt.executeQuery();

            while (rs.next()) {
                Assento assento = new Assento();

                assento.setIdAssento(rs.getInt("ID_ASSENTO"));
                assento.setIdSala(rs.getInt("ID_SALA"));
                assento.setFileira(rs.getString("FILEIRA"));
                assento.setNumeroAssento(rs.getInt("NUMERO_ASSENTO"));
                assento.setTipoAssento(rs.getString("TIPO_ASSENTO"));

                assentos.add(assento);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar assentos disponíveis: " + e.getMessage());
        }

        return assentos;
    }
}