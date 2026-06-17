package br.com.redecinema;

import br.com.redecinema.model.Assento;
import br.com.redecinema.model.CinemaUnidade;
import br.com.redecinema.model.Filme;
import br.com.redecinema.model.Funcionario;
import br.com.redecinema.model.RedeCinema;
import br.com.redecinema.model.Sala;
import br.com.redecinema.model.Sessao;
import br.com.redecinema.repository.AssentoRepository;
import br.com.redecinema.repository.CinemaUnidadeRepository;
import br.com.redecinema.repository.FilmeRepository;
import br.com.redecinema.repository.FuncionarioRepository;
import br.com.redecinema.repository.RedeCinemaRepository;
import br.com.redecinema.repository.SalaRepository;
import br.com.redecinema.repository.SessaoRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {
    private final FilmeRepository filmes;
    private final RedeCinemaRepository redes;
    private final CinemaUnidadeRepository unidades;
    private final SalaRepository salas;
    private final AssentoRepository assentos;
    private final SessaoRepository sessoes;
    private final FuncionarioRepository funcionarios;

    private record UnidadeSeed(String nome, String cnpj, String logradouro, String numero, String bairro,
                               String cidade, String estado, String cep) {}

    private static final List<UnidadeSeed> UNIDADES_INICIAIS = List.of(
        new UnidadeSeed("Grupo Cine Cacador", "12345678000270", "Avenida Dom Pedro II", "100", "Centro", "Cacador", "SC", "89500000"),
        new UnidadeSeed("Grupo Cine Videira", "12345678000350", "Rua XV de Novembro", "250", "Centro", "Videira", "SC", "89560000"),
        new UnidadeSeed("Grupo Cine Fraiburgo", "12345678000431", "Avenida Rene Frey", "320", "Centro", "Fraiburgo", "SC", "89580000"),
        new UnidadeSeed("Grupo Cine Rio do Sul", "12345678000512", "Alameda Aristiliano Ramos", "410", "Centro", "Rio do Sul", "SC", "89160000"),
        new UnidadeSeed("Grupo Cine Curitibanos", "12345678000601", "Avenida Salomao Carneiro de Almeida", "520", "Centro", "Curitibanos", "SC", "89520000")
    );

    public DataInitializer(FilmeRepository filmes, RedeCinemaRepository redes, CinemaUnidadeRepository unidades,
                           SalaRepository salas, AssentoRepository assentos, SessaoRepository sessoes,
                           FuncionarioRepository funcionarios) {
        this.filmes = filmes;
        this.redes = redes;
        this.unidades = unidades;
        this.salas = salas;
        this.assentos = assentos;
        this.sessoes = sessoes;
        this.funcionarios = funcionarios;
    }

    @Override
    public void run(String... args) {
        criarFilmesIniciais();
        criarFuncionarioInicial();
        RedeCinema rede = criarRedeInicial();

        for (UnidadeSeed seed : UNIDADES_INICIAIS) {
            CinemaUnidade unidade = criarOuAtualizarUnidade(rede, seed);
            Sala sala = criarSalaInicial(unidade);
            criarAssentosIniciais(sala);
            criarSessoesIniciais(sala);
        }

        atualizarAgendaParaHoje();
    }

    private void criarFilmesIniciais() {
        if (filmes.count() > 0) {
            return;
        }

        filmes.saveAll(List.of(
            criarFilme("Kingdom of the Planet of the Apes", "Planeta dos Macacos: O Reinado", 145, "14",
                "Muitos anos apos o reinado de Cesar, um jovem macaco inicia uma jornada que muda o futuro de sua especie."),
            criarFilme("Inside Out 2", "Divertida Mente 2", 96, "Livre",
                "Novas emocoes chegam para transformar a vida de Riley em uma aventura colorida e cheia de descobertas."),
            criarFilme("A Quiet Place: Day One", "Um Lugar Silencioso: Dia Um", 99, "14",
                "No primeiro dia da invasao, sobreviver significa aprender rapidamente que qualquer som pode ser fatal.")
        ));
    }

    private Filme criarFilme(String tituloOriginal, String tituloBrasil, int duracao, String classificacao, String sinopse) {
        Filme filme = new Filme();
        filme.setTituloOriginal(tituloOriginal);
        filme.setTituloBrasil(tituloBrasil);
        filme.setDuracaoMinutos(duracao);
        filme.setClassificacaoIndicativa(classificacao);
        filme.setSinopse(sinopse);
        return filme;
    }

    private void criarFuncionarioInicial() {
        String email = "funcionario@vision.com";
        if (funcionarios.existsByEmail(email)) {
            return;
        }

        Funcionario funcionario = new Funcionario();
        funcionario.setNomeCompleto("Funcionario Caixa");
        funcionario.setCpf("00000000000");
        funcionario.setEmail(email);
        funcionario.setTelefone("49999999999");
        funcionario.setUnidade("Cacador");
        funcionario.setCargo("Atendimento");
        funcionario.setSenhaHash("123456");
        funcionario.setAtivo(true);
        funcionario.setDataCadastro(LocalDateTime.now());
        funcionarios.save(funcionario);
    }
    private RedeCinema criarRedeInicial() {
        return redes.findAll().stream().findFirst().orElseGet(() -> {
            RedeCinema rede = new RedeCinema();
            rede.setNomeRede("Grupo Cine");
            rede.setCnpj("12345678000190");
            return redes.save(rede);
        });
    }

    private CinemaUnidade criarOuAtualizarUnidade(RedeCinema rede, UnidadeSeed seed) {
        CinemaUnidade unidade = unidades.findAll().stream()
            .filter(item -> item.getCidade().equalsIgnoreCase(seed.cidade()) || item.getCnpj().equals(seed.cnpj()))
            .findFirst()
            .orElseGet(CinemaUnidade::new);

        unidade.setRedeCinema(rede);
        unidade.setNomeFantasia(seed.nome());
        unidade.setCnpj(seed.cnpj());
        unidade.setLogradouro(seed.logradouro());
        unidade.setNumero(seed.numero());
        unidade.setBairro(seed.bairro());
        unidade.setCidade(seed.cidade());
        unidade.setEstado(seed.estado());
        unidade.setCep(seed.cep());
        return unidades.save(unidade);
    }

    private Sala criarSalaInicial(CinemaUnidade unidade) {
        return salas.findByUnidadeIdCinemaUnidade(unidade.getIdCinemaUnidade()).stream().findFirst().orElseGet(() -> {
            Sala sala = new Sala();
            sala.setUnidade(unidade);
            sala.setNumeroSala(2);
            sala.setCapacidade(60);
            sala.setTipoSala("2D");
            sala.setAtiva(true);
            return salas.save(sala);
        });
    }

    private void criarAssentosIniciais(Sala sala) {
        List<Assento> existentes = assentos.findBySalaIdSalaOrderByFilaAscNumeroAsc(sala.getIdSala());
        List<String> filas = List.of("A", "B", "C", "D", "E", "F");

        for (String fila : filas) {
            for (int numero = 1; numero <= 10; numero++) {
                int numeroAssento = numero;
                boolean jaExiste = existentes.stream()
                    .anyMatch(assento -> fila.equalsIgnoreCase(assento.getFila()) && numeroAssento == assento.getNumero());
                if (jaExiste) {
                    continue;
                }

                Assento assento = new Assento();
                assento.setSala(sala);
                assento.setFila(fila);
                assento.setNumero(numero);
                assento.setTipoAssento(numero <= 2 ? "Preferencial" : "Comum");
                assento.setAtivo(true);
                assentos.save(assento);
            }
        }
    }

    private void criarSessoesIniciais(Sala sala) {
        LocalDate hoje = LocalDate.now();
        List<LocalTime> horarios = List.of(LocalTime.of(15, 5), LocalTime.of(19, 30), LocalTime.of(21, 35));

        for (Filme filme : filmes.findAll()) {
            if (!sessoes.findByFilmeIdFilmeAndSalaIdSala(filme.getIdFilme(), sala.getIdSala()).isEmpty()) {
                continue;
            }

            for (LocalTime horario : horarios) {
                Sessao sessao = new Sessao();
                sessao.setFilme(filme);
                sessao.setSala(sala);
                sessao.setInicio(LocalDateTime.of(hoje, horario));
                sessao.setFim(LocalDateTime.of(hoje, horario).plusMinutes(filme.getDuracaoMinutos()));
                sessao.setValorBase(new BigDecimal("32.00"));
                sessao.setIdioma("Dublado");
                sessao.setTipoExibicao("2D");
                sessao.setStatusSessao("Aberta");
                sessoes.save(sessao);
            }
        }
    }

    private void atualizarAgendaParaHoje() {
        LocalDate hoje = LocalDate.now();
        for (Sessao sessao : sessoes.findAll()) {
            if (sessao.getInicio() == null || sessao.getInicio().toLocalDate().isEqual(hoje)) {
                continue;
            }

            long duracaoMinutos = java.time.Duration.between(sessao.getInicio(), sessao.getFim()).toMinutes();
            LocalDateTime novoInicio = LocalDateTime.of(hoje, sessao.getInicio().toLocalTime());
            sessao.setInicio(novoInicio);
            sessao.setFim(novoInicio.plusMinutes(Math.max(duracaoMinutos, 60)));
            sessoes.save(sessao);
        }
    }
}