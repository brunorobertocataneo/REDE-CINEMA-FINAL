package br.com.redecinema.view;

import br.com.redecinema.dao.FilmeDAO;
import br.com.redecinema.model.Filme;

import javax.swing.*;
import java.awt.*;
import java.util.List;

public class TelaFilmes extends JFrame {

    private JTextField txtTituloOriginal;
    private JTextField txtTituloBrasil;
    private JTextField txtDuracao;
    private JTextField txtClassificacao;
    private JTextArea txtLista;

    public TelaFilmes() {

        setTitle("Cadastro de Filmes");
        setSize(650, 500);
        setLocationRelativeTo(null);

        setLayout(new BorderLayout());

        JPanel painelFormulario = new JPanel(new GridLayout(5, 2, 5, 5));

        JLabel lblTituloOriginal = new JLabel("Título Original:");
        txtTituloOriginal = new JTextField();

        JLabel lblTituloBrasil = new JLabel("Título Brasil:");
        txtTituloBrasil = new JTextField();

        JLabel lblDuracao = new JLabel("Duração:");
        txtDuracao = new JTextField();

        JLabel lblClassificacao = new JLabel("Classificação:");
        txtClassificacao = new JTextField();

        JButton btnSalvar = new JButton("Salvar");
        JButton btnListar = new JButton("Listar Filmes");

        painelFormulario.add(lblTituloOriginal);
        painelFormulario.add(txtTituloOriginal);

        painelFormulario.add(lblTituloBrasil);
        painelFormulario.add(txtTituloBrasil);

        painelFormulario.add(lblDuracao);
        painelFormulario.add(txtDuracao);

        painelFormulario.add(lblClassificacao);
        painelFormulario.add(txtClassificacao);

        painelFormulario.add(btnSalvar);
        painelFormulario.add(btnListar);

        txtLista = new JTextArea();
        txtLista.setEditable(false);

        JScrollPane scroll = new JScrollPane(txtLista);

        add(painelFormulario, BorderLayout.NORTH);
        add(scroll, BorderLayout.CENTER);

        btnSalvar.addActionListener(e -> salvarFilme());
        btnListar.addActionListener(e -> listarFilmes());
    }

    private void salvarFilme() {

        try {
            Filme filme = new Filme();

            filme.setTituloOriginal(txtTituloOriginal.getText());
            filme.setTituloBrasil(txtTituloBrasil.getText());
            filme.setDuracaoMinutos(Integer.parseInt(txtDuracao.getText()));
            filme.setClassificacao(txtClassificacao.getText());

            FilmeDAO filmeDAO = new FilmeDAO();
            filmeDAO.cadastrar(filme);

            JOptionPane.showMessageDialog(this, "Filme cadastrado com sucesso!");

            limparCampos();
            listarFilmes();

        } catch (NumberFormatException e) {
            JOptionPane.showMessageDialog(this, "A duração deve ser um número.");
        }
    }

    private void listarFilmes() {

        FilmeDAO filmeDAO = new FilmeDAO();
        List<Filme> filmes = filmeDAO.listar();

        txtLista.setText("");

        for (Filme filme : filmes) {
            txtLista.append(
                    "ID: " + filme.getIdFilme()
                    + " | Título: " + filme.getTituloBrasil()
                    + " | Original: " + filme.getTituloOriginal()
                    + " | Duração: " + filme.getDuracaoMinutos() + " min"
                    + " | Classificação: " + filme.getClassificacao()
                    + "\n"
            );
        }
    }

    private void limparCampos() {
        txtTituloOriginal.setText("");
        txtTituloBrasil.setText("");
        txtDuracao.setText("");
        txtClassificacao.setText("");
    }
}