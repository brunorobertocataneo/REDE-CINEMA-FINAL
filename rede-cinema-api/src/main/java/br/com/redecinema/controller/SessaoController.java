package br.com.redecinema.controller;

import br.com.redecinema.dto.SessaoRequest;
import br.com.redecinema.model.Sessao;
import br.com.redecinema.repository.FilmeRepository;
import br.com.redecinema.repository.SalaRepository;
import br.com.redecinema.repository.SessaoRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/sessoes")
@CrossOrigin("*")
public class SessaoController {
    private final SessaoRepository sessoes;
    private final FilmeRepository filmes;
    private final SalaRepository salas;

    public SessaoController(SessaoRepository sessoes, FilmeRepository filmes, SalaRepository salas) {
        this.sessoes = sessoes;
        this.filmes = filmes;
        this.salas = salas;
    }

    @GetMapping
    public List<Sessao> listar(@RequestParam(required = false) Integer filmeId,
                               @RequestParam(required = false) Integer salaId,
                               @RequestParam(required = false) Integer unidadeId) {
        if (filmeId != null && unidadeId != null) return sessoes.findByFilmeIdFilmeAndSalaUnidadeIdCinemaUnidade(filmeId, unidadeId);
        if (filmeId != null) return sessoes.findByFilmeIdFilme(filmeId);
        if (salaId != null) return sessoes.findBySalaIdSala(salaId);
        if (unidadeId != null) return sessoes.findBySalaUnidadeIdCinemaUnidade(unidadeId);
        return sessoes.findAll();
    }

    @PostMapping
    public ResponseEntity<Sessao> criar(@RequestBody SessaoRequest request) {
        var filme = filmes.findById(request.idFilme());
        var sala = salas.findById(request.idSala());
        if (filme.isEmpty() || sala.isEmpty()) return ResponseEntity.notFound().build();

        var sessao = new Sessao();
        sessao.setFilme(filme.get());
        sessao.setSala(sala.get());
        sessao.setInicio(request.inicio());
        sessao.setFim(request.fim());
        sessao.setValorBase(request.valorBase());
        sessao.setIdioma(request.idioma());
        sessao.setTipoExibicao(request.tipoExibicao());
        if (request.statusSessao() != null) sessao.setStatusSessao(request.statusSessao());
        return ResponseEntity.ok(sessoes.save(sessao));
    }
}