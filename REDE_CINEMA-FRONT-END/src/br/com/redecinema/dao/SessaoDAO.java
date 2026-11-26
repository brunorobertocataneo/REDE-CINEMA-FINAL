package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Sessao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class SessaoDAO {

    public void cadastrar(Sessao sessao) {

        String sql = "INSERT INTO SESSAO "
                + "(ID_SALA, ID_FILME, DATA_SESSAO, HORARIO_SESSAO, VALOR_INGRESSO, IDIOMA, TIPO_EXIBICAO) "
                + "VALUES (?, ?, ?, ?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, sessao.getIdSala());
            stmt.setInt(2, sessao.getIdFilme());
            stmt.setDate(3, sessao.getDataSessao());
            stmt.setTime(4, sessao.getHorarioSessao());
            stmt.setBigDecimal(5, sessao.getValorIngresso());
            stmt.setString(6, sessao.getIdioma());
            stmt.setString(7, sessao.getTipoExibicao());

            stmt.executeUpdate();

            System.out.println("Sessão cadastrada com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar sessão: " + e.getMessage());
        }
    }

    public List<Sessao> listar() {

        List<Sessao> sessoes = new ArrayList<>();

        String sql = "SELECT * FROM SESSAO";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                Sessao sessao = new Sessao();

                sessao.setIdSessao(rs.getInt("ID_SESSAO"));
                sessao.setIdSala(rs.getInt("ID_SALA"));
                sessao.setIdFilme(rs.getInt("ID_FILME"));
                sessao.setDataSessao(rs.getDate("DATA_SESSAO"));
                sessao.setHorarioSessao(rs.getTime("HORARIO_SESSAO"));
                sessao.setValorIngresso(rs.getBigDecimal("VALOR_INGRESSO"));
                sessao.setIdioma(rs.getString("IDIOMA"));
                sessao.setTipoExibicao(rs.getString("TIPO_EXIBICAO"));

                sessoes.add(sessao);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar sessões: " + e.getMessage());
        }

        return sessoes;
    }
    public void listarProgramacao() {

    String sql = "SELECT s.ID_SESSAO, f.TITULO_BRASIL, sa.NUMERO_SALA, "
            + "s.DATA_SESSAO, s.HORARIO_SESSAO, s.VALOR_INGRESSO, "
            + "s.IDIOMA, s.TIPO_EXIBICAO "
            + "FROM SESSAO s "
            + "INNER JOIN FILME f ON s.ID_FILME = f.ID_FILME "
            + "INNER JOIN SALA sa ON s.ID_SALA = sa.ID_SALA "
            + "ORDER BY s.DATA_SESSAO, s.HORARIO_SESSAO";

    try (Connection conn = Conexao.conect();
         PreparedStatement stmt = conn.prepareStatement(sql);
         ResultSet rs = stmt.executeQuery()) {

        System.out.println("\n===== PROGRAMAÇÃO DO CINEMA =====");

        while (rs.next()) {
            System.out.println(
                    "Sessão ID: " + rs.getInt("ID_SESSAO")
                    + " | Filme: " + rs.getString("TITULO_BRASIL")
                    + " | Sala: " + rs.getInt("NUMERO_SALA")
                    + " | Data: " + rs.getDate("DATA_SESSAO")
                    + " | Hora: " + rs.getTime("HORARIO_SESSAO")
                    + " | Valor: R$ " + rs.getBigDecimal("VALOR_INGRESSO")
                    + " | " + rs.getString("IDIOMA")
                    + " | " + rs.getString("TIPO_EXIBICAO")
            );
        }

    } catch (SQLException e) {
        System.out.println("Erro ao listar programação: " + e.getMessage());
    }
}
}