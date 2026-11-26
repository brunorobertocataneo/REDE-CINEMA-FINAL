package br.com.redecinema.dao;

import br.com.redecinema.model.RedeCinema;
import br.com.redecinema.conexao.Conexao;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class RedeCinemaDAO {

    public void cadastrar(RedeCinema rede) {
        String sql = "INSERT INTO REDE_CINEMA (CNPJ, NOME_REDE) VALUES (?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setString(1, rede.getCnpj());
            stmt.setString(2, rede.getNomeRede());

            stmt.executeUpdate();

            System.out.println("Rede de cinema cadastrada com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar rede de cinema: " + e.getMessage());
        }
    }

    public List<RedeCinema> listar() {
        List<RedeCinema> redes = new ArrayList<>();

        String sql = "SELECT * FROM REDE_CINEMA";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {
                RedeCinema rede = new RedeCinema();

                rede.setIdRedeCinema(rs.getInt("ID_REDE_CINEMA"));
                rede.setCnpj(rs.getString("CNPJ"));
                rede.setNomeRede(rs.getString("NOME_REDE"));

                redes.add(rede);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar redes de cinema: " + e.getMessage());
        }

        return redes;
    }
}