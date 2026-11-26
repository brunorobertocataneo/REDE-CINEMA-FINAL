package br.com.redecinema.view;

import br.com.redecinema.dao.SessaoDAO;
import br.com.redecinema.model.Sessao;

import javax.swing.*;
import java.awt.*;
import java.math.BigDecimal;
import java.sql.Date;
import java.sql.Time;
import java.util.List;

public class TelaSessoes extends JFrame {

    private JTextField txtIdSala;
    private JTextField txtIdFilme;
    private JTextField txtData;
    private JTextField txtHorario;
    private JTextField txtValor;
    private JTextField txtIdioma;
    private JTextField txtTipoExibicao;
    private JTextArea txtLista;

    public TelaSessoes() {

        setTitle("Cadastro de Sessões");
        setSize(700, 550);
        setLocationRelativeTo(null);
        setDefaultCloseOperation(JFrame.DISPOSE_ON_CLOSE);

        setLayout(new BorderLayout());

        JPanel painel = new JPanel(new GridLayout(8, 2, 5, 5));

        txtIdSala = new JTextField();
        txtIdFilme = new JTextField();
        txtData = new JTextField();
        txtHorario = new JTextField();
        txtValor = new JTextField();
        txtIdioma = new JTextField();
        txtTipoExibicao = new JTextField();

        JButton btnSalvar = new JButton("Salvar");
        JButton btnListar = new JButton("Listar Sessões");

        painel.add(new JLabel("ID Sala:"));
        painel.add(txtIdSala);

        painel.add(new JLabel("ID Filme:"));
        painel.add(txtIdFilme);

        painel.add(new JLabel("Data (AAAA-MM-DD):"));
        painel.add(txtData);

        painel.add(new JLabel("Horário (HH:MM:SS):"));
        painel.add(txtHorario);

        painel.add(new JLabel("Valor Ingresso:"));
        painel.add(txtValor);

        painel.add(new JLabel("Idioma:"));
        painel.add(txtIdioma);

        painel.add(new JLabel("Tipo Exibição:"));
        painel.add(txtTipoExibicao);

        painel.add(btnSalvar);
        painel.add(btnListar);

        txtLista = new JTextArea();
        txtLista.setEditable(false);

        add(painel, BorderLayout.NORTH);
        add(new JScrollPane(txtLista), BorderLayout.CENTER);

        btnSalvar.addActionListener(e -> salvarSessao());
        btnListar.addActionListener(e -> listarSessoes());
    }

    private void salvarSessao() {
        try {
            Sessao sessao = new Sessao();

            sessao.setIdSala(Integer.parseInt(txtIdSala.getText()));
            sessao.setIdFilme(Integer.parseInt(txtIdFilme.getText()));
            sessao.setDataSessao(Date.valueOf(txtData.getText()));
            sessao.setHorarioSessao(Time.valueOf(txtHorario.getText()));
            sessao.setValorIngresso(new BigDecimal(txtValor.getText()));
            sessao.setIdioma(txtIdioma.getText());
            sessao.setTipoExibicao(txtTipoExibicao.getText());

            SessaoDAO sessaoDAO = new SessaoDAO();
            sessaoDAO.cadastrar(sessao);

            JOptionPane.showMessageDialog(this, "Sessão cadastrada com sucesso!");

            limparCampos();
            listarSessoes();

        } catch (Exception e) {
            JOptionPane.showMessageDialog(this, "Erro ao cadastrar sessão. Verifique os dados.");
        }
    }

    private void listarSessoes() {
        SessaoDAO sessaoDAO = new SessaoDAO();
        List<Sessao> sessoes = sessaoDAO.listar();

        txtLista.setText("");

        for (Sessao sessao : sessoes) {
            txtLista.append(
                    "ID: " + sessao.getIdSessao()
                    + " | Sala: " + sessao.getIdSala()
                    + " | Filme: " + sessao.getIdFilme()
                    + " | Data: " + sessao.getDataSessao()
                    + " | Hora: " + sessao.getHorarioSessao()
                    + " | Valor: R$ " + sessao.getValorIngresso()
                    + " | " + sessao.getIdioma()
                    + " | " + sessao.getTipoExibicao()
                    + "\n"
            );
        }
    }

    private void limparCampos() {
        txtIdSala.setText("");
        txtIdFilme.setText("");
        txtData.setText("");
        txtHorario.setText("");
        txtValor.setText("");
        txtIdioma.setText("");
        txtTipoExibicao.setText("");
    }
}