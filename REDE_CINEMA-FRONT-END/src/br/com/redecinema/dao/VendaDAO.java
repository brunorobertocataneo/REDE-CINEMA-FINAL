package br.com.redecinema.dao;

import br.com.redecinema.conexao.Conexao;
import br.com.redecinema.model.Venda;

import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class VendaDAO {

    public void cadastrar(Venda venda) {

        String sql = "INSERT INTO VENDA "
                + "(ID_USUARIO, ID_ATENDENTE, VALOR_TOTAL, FORMA_PAGAMENTO) "
                + "VALUES (?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql)) {

            stmt.setObject(1, venda.getIdUsuario());
            stmt.setObject(2, venda.getIdAtendente());
            stmt.setBigDecimal(3, venda.getValorTotal());
            stmt.setString(4, venda.getFormaPagamento());

            stmt.executeUpdate();

            System.out.println("Venda cadastrada com sucesso!");

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar venda: " + e.getMessage());
        }
    }

    public int cadastrarRetornandoId(Venda venda) {

        String sql = "INSERT INTO VENDA "
                + "(ID_USUARIO, ID_ATENDENTE, VALOR_TOTAL, FORMA_PAGAMENTO) "
                + "VALUES (?, ?, ?, ?)";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            stmt.setObject(1, venda.getIdUsuario());
            stmt.setObject(2, venda.getIdAtendente());
            stmt.setBigDecimal(3, venda.getValorTotal());
            stmt.setString(4, venda.getFormaPagamento());

            stmt.executeUpdate();

            ResultSet rs = stmt.getGeneratedKeys();

            if (rs.next()) {
                return rs.getInt(1);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao cadastrar venda: " + e.getMessage());
        }

        return -1;
    }

    public List<Venda> listar() {

        List<Venda> vendas = new ArrayList<>();

        String sql = "SELECT * FROM VENDA";

        try (Connection conn = Conexao.conect();
             PreparedStatement stmt = conn.prepareStatement(sql);
             ResultSet rs = stmt.executeQuery()) {

            while (rs.next()) {

                Venda venda = new Venda();

                venda.setIdVenda(rs.getInt("ID_VENDA"));
                venda.setIdUsuario((Integer) rs.getObject("ID_USUARIO"));
                venda.setIdAtendente((Integer) rs.getObject("ID_ATENDENTE"));
                venda.setDataVenda(rs.getTimestamp("DATA_VENDA"));
                venda.setValorTotal(rs.getBigDecimal("VALOR_TOTAL"));
                venda.setFormaPagamento(rs.getString("FORMA_PAGAMENTO"));

                vendas.add(venda);
            }

        } catch (SQLException e) {
            System.out.println("Erro ao listar vendas: " + e.getMessage());
        }

        return vendas;
    }
    public void relatorioVendas() {

    String sql = "SELECT "
            + "COUNT(v.ID_VENDA) AS TOTAL_VENDAS, "
            + "SUM(v.VALOR_TOTAL) AS FATURAMENTO_TOTAL "
            + "FROM VENDA v";

    try (Connection conn = Conexao.conect();
         PreparedStatement stmt = conn.prepareStatement(sql);
         ResultSet rs = stmt.executeQuery()) {

        System.out.println("\n===== RELATÓRIO DE VENDAS =====");

        if (rs.next()) {
            System.out.println("Total de vendas: " + rs.getInt("TOTAL_VENDAS"));
            System.out.println("Faturamento total: R$ " + rs.getBigDecimal("FATURAMENTO_TOTAL"));
        }

    } catch (SQLException e) {
        System.out.println("Erro ao gerar relatório: " + e.getMessage());
    }
}
}