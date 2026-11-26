package br.com.redecinema.view;

import javax.swing.*;
import java.awt.*;

public class TelaPrincipal extends JFrame {

    public TelaPrincipal() {

        setTitle("Sistema Rede de Cinemas");
        setSize(400, 350);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);

        setLayout(new GridLayout(6, 1, 10, 10));

        JButton btnFilmes = new JButton("Filmes");
        JButton btnSessoes = new JButton("Sessões");
        JButton btnIngressos = new JButton("Ingressos");
        JButton btnRelatorios = new JButton("Relatórios");
        JButton btnSair = new JButton("Sair");

        add(new JLabel("Sistema Rede de Cinemas", SwingConstants.CENTER));
        add(btnFilmes);
        add(btnSessoes);
        add(btnIngressos);
        add(btnRelatorios);
        add(btnSair);

        // Botão Filmes
        btnFilmes.addActionListener(e -> {
            TelaFilmes telaFilmes = new TelaFilmes();
            telaFilmes.setVisible(true);
        });

        // Botão Sessões
        btnSessoes.addActionListener(e -> {
            TelaSessoes telaSessoes = new TelaSessoes();
            telaSessoes.setVisible(true);
        });

        // Botão Sair
        btnSair.addActionListener(e -> System.exit(0));
    }
}