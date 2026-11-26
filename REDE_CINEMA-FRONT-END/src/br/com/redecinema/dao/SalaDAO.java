package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Sala;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class SalaDAO {

    public void cadastrar(Sala sala) {

        String sql = "INSERT INTO SALA "
                + "(ID_CINEMA_UNIDADE, NUMERO_SALA, CAPACIDADE, TIPO_SALA) "
                + "VALUES (?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setInt(1, sala.getIdCinemaUnidade());
            stmt.setInt(2, sala.getNumeroSala());
            stmt.setInt(3, sala.getCapacidade());
            stmt.setString(4, sala.getTipoSala());

            stmt.executeUpdate();

            System.out.println("Sala cadastrada com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro: " + e.getMessage());
        }
    }

    public List<Sala> listar() {

        List<Sala> salas = new ArrayList<>();

        String sql = "SELECT * FROM SALA";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {

                Sala sala = new Sala();

                sala.setIdSala(rs.getInt("ID_SALA"));
                sala.setIdCinemaUnidade(rs.getInt("ID_CINEMA_UNIDADE"));
                sala.setNumeroSala(rs.getInt("NUMERO_SALA"));
                sala.setCapacidade(rs.getInt("CAPACIDADE"));
                sala.setTipoSala(rs.getString("TIPO_SALA"));

                salas.add(sala);
            }

        } catch (SQLException e) {
            System.out.println("Erro: " + e.getMessage());
        }

        return salas;
    }
}