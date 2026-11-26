package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Ingresso;
import br.com.redecinema.model.Assento;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class IngressoDAO {

    public void cadastrar(Ingresso ingresso) {

        String sql = "INSERT INTO INGRESSO "
                + "(ID_VENDA, ID_SESSAO, ID_ASSENTO, TIPO_INGRESSO, VALOR, STATUS_INGRESSO) "
                + "VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, ingresso.getIdVenda());
            stmt.setInt(2, ingresso.getIdSessao());
            stmt.setInt(3, ingresso.getIdAssento());
            stmt.setString(4, ingresso.getTipoIngresso());
            stmt.setBigDecimal(5, ingresso.getValor());
            stmt.setString(6, ingresso.getStatusIngresso());

            stmt.executeUpdate();

            System.out.println("Ingresso cadastrado com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar ingresso: " + e.getMessage());
        }
    }

    public List<Ingresso> listar() {

        List<Ingresso> ingressos = new ArrayList<>();

        String sql = "SELECT * FROM INGRESSO";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {

                Ingresso ingresso = new Ingresso();

                ingresso.setIdIngresso(rs.getInt("ID_INGRESSO"));
                ingresso.setIdVenda(rs.getInt("ID_VENDA"));
                ingresso.setIdSessao(rs.getInt("ID_SESSAO"));
                ingresso.setIdAssento(rs.getInt("ID_ASSENTO"));
                ingresso.setTipoIngresso(rs.getString("TIPO_INGRESSO"));
                ingresso.setValor(rs.getBigDecimal("VALOR"));
                ingresso.setStatusIngresso(rs.getString("STATUS_INGRESSO"));

                ingressos.add(ingresso);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar ingressos: " + e.getMessage());
        }

        return ingressos;
    }

     public List<Assento> listarDisponiveisPorSessao(int idSessao) {

    List<Assento> assentos = new ArrayList<>();

    String sql = "SELECT a.* FROM ASSENTO a "
            + "INNER JOIN SESSAO s ON a.ID_SALA = s.ID_SALA "
            + "WHERE s.ID_SESSAO = ? "
            + "AND a.ID_ASSENTO NOT IN ( "
            + "    SELECT i.ID_ASSENTO FROM INGRESSO i "
            + "    WHERE i.ID_SESSAO = ? "
            + "    AND i.STATUS_INGRESSO = 'Vendido' "
            + ")";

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
public void cancelar(int idIngresso) {

    String sql = "UPDATE INGRESSO "
            + "SET STATUS_INGRESSO = 'Cancelado' "
            + "WHERE ID_INGRESSO = ?";

    try (Connection conn = Conexao.conect();
         PreparedStatement stmt = conn.prepareStatement(sql)) {

        stmt.setInt(1, idIngresso);

        int linhasAfetadas = stmt.executeUpdate();

        if (linhasAfetadas > 0) {
            System.out.println("Ingresso cancelado com sucesso!");
        } else {
            System.out.println("Ingresso não encontrado.");
        }

    } catch (SQLException e) {
        System.out.println("Erro ao cancelar ingresso: " + e.getMessage());
    }
}
}