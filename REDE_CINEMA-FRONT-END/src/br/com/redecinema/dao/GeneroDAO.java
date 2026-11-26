package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Genero;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.util.ArrayList;
import java.util.List;

public class GeneroDAO {

    public void cadastrar(Genero genero) {

        String sql = "INSERT INTO GENERO (NOME_GENERO) VALUES (?)";

        try (
             Connection conn = Conexao.conect();
            PreparedStatement stmt = conn.prepareStatement(sql)
  ) {

            stmt.setString(1, genero.getNomeGenero());

            stmt.executeUpdate();

            System.out.println("Gênero cadastrado com sucesso!");

        } catch (Exception e) {

            System.out.println("Erro ao cadastrar gênero: " + e.getMessage());
        }
    }


    public List<Genero> listar() {

    List<Genero> generos = new ArrayList<>();

    String sql = "SELECT * FROM GENERO";

    try (
            Connection conn = Conexao.conect();
            PreparedStatement stmt = conn.prepareStatement(sql);
            ResultSet rs = stmt.executeQuery()
    ) {

        while (rs.next()) {

            Genero genero = new Genero();

            genero.setIdGenero(rs.getInt("ID_GENERO"));
            genero.setNomeGenero(rs.getString("NOME_GENERO"));

            generos.add(genero);
        }

    } catch (Exception e) {

        System.out.println("Erro ao listar gêneros: " + e.getMessage());
    }

    return generos;
}

public void atualizar(Genero genero) {
    String sql = "UPDATE GENERO SET NOME_GENERO = ? WHERE ID_GENERO = ?";

    try (
        Connection conn = Conexao.conect();
        PreparedStatement stmt = conn.prepareStatement(sql)
    ) {
        stmt.setString(1, genero.getNomeGenero());
        stmt.setInt(2, genero.getIdGenero());

        stmt.executeUpdate();

        System.out.println("Gênero atualizado com sucesso!");

    } catch (Exception e) {
        System.out.println("Erro ao atualizar gênero: " + e.getMessage());
    }
}

public void deletar(int idGenero) {
    String sql = "DELETE FROM GENERO WHERE ID_GENERO = ?";

    try (
        Connection conn = Conexao.conect();
        PreparedStatement stmt = conn.prepareStatement(sql)
    ) {
        stmt.setInt(1, idGenero);

        stmt.executeUpdate();

        System.out.println("Gênero deletado com sucesso!");

    } catch (Exception e) {
        System.out.println("Erro ao deletar gênero: " + e.getMessage());
    }
}
}


// O DAO (Data Access Object) é uma classe responsável por encapsular o acesso a dados de uma entidade específica, neste caso, a entidade "Genero". Ele fornece métodos para realizar operações de CRUD (Create, Read, Update, Delete) no banco de dados. No exemplo acima, o método "cadastrar" é utilizado para inserir um novo gênero no banco de dados. Ele utiliza uma conexão com o banco de dados e um PreparedStatement para executar a consulta SQL de inserção.