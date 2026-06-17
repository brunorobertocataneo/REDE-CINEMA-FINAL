package br.com.redecinema.controller;

import br.com.redecinema.model.Filme;
import br.com.redecinema.model.Sala;
import br.com.redecinema.model.Sessao;
import br.com.redecinema.repository.FilmeRepository;
import br.com.redecinema.repository.IngressoRepository;
import br.com.redecinema.repository.SalaRepository;
import br.com.redecinema.repository.SessaoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@RestController
@RequestMapping("/filmes")
@CrossOrigin("*")
public class FilmeController {
    private final FilmeRepository filmeRepository;
    private final SalaRepository salaRepository;
    private final SessaoRepository sessaoRepository;
    private final IngressoRepository ingressoRepository;

    public FilmeController(FilmeRepository filmeRepository, SalaRepository salaRepository, SessaoRepository sessaoRepository, IngressoRepository ingressoRepository) {
        this.filmeRepository = filmeRepository;
        this.salaRepository = salaRepository;
        this.sessaoRepository = sessaoRepository;
        this.ingressoRepository = ingressoRepository;
    }

    @GetMapping
    public List<Filme> listar() { return filmeRepository.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Filme> buscar(@PathVariable Integer id) {
        return filmeRepository.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Filme criar(@RequestBody Filme filme) {
        filme.setIdFilme(null);
        Filme salvo = filmeRepository.save(filme);
        criarSessoesPadrao(salvo);
        return salvo;
    }

    @PutMapping("/{id}")
    public ResponseEntity<Filme> atualizar(@PathVariable Integer id, @RequestBody Filme filme) {
        if (!filmeRepository.existsById(id)) return ResponseEntity.notFound().build();
        filme.setIdFilme(id);
        return ResponseEntity.ok(filmeRepository.save(filme));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> excluir(@PathVariable Integer id) {
        if (!filmeRepository.existsById(id)) return ResponseEntity.notFound().build();
        ingressoRepository.deleteBySessaoFilmeIdFilme(id);
        sessaoRepository.deleteByFilmeIdFilme(id);
        filmeRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    private void criarSessoesPadrao(Filme filme) {
        LocalDate hoje = LocalDate.now();
        List<LocalTime> horarios = List.of(LocalTime.of(15, 5), LocalTime.of(19, 30), LocalTime.of(21, 35));

        for (Sala sala : salaRepository.findAll()) {
            for (LocalTime horario : horarios) {
                LocalDateTime inicio = LocalDateTime.of(hoje, horario);
                Sessao sessao = new Sessao();
                sessao.setFilme(filme);
                sessao.setSala(sala);
                sessao.setInicio(inicio);
                sessao.setFim(inicio.plusMinutes(Math.max(filme.getDuracaoMinutos(), 60)));
                sessao.setValorBase(new BigDecimal("32.00"));
                sessao.setIdioma("Dublado");
                sessao.setTipoExibicao("2D");
                sessao.setStatusSessao("Aberta");
                sessaoRepository.save(sessao);
            }
        }
    }
}