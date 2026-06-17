package br.com.redecinema.controller;

import br.com.redecinema.dto.FilmePessoaFuncaoRequest;
import br.com.redecinema.model.*;
import br.com.redecinema.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/filmes/{idFilme}/equipe")
@CrossOrigin("*")
public class FilmeEquipeController {
    private final FilmeRepository filmes;
    private final PessoaRepository pessoas;
    private final FuncaoRepository funcoes;
    private final FilmePessoaFuncaoRepository equipe;

    public FilmeEquipeController(FilmeRepository filmes, PessoaRepository pessoas, FuncaoRepository funcoes, FilmePessoaFuncaoRepository equipe) {
        this.filmes = filmes;
        this.pessoas = pessoas;
        this.funcoes = funcoes;
        this.equipe = equipe;
    }

    @PostMapping
    public ResponseEntity<FilmePessoaFuncao> vincular(@PathVariable Integer idFilme, @RequestBody FilmePessoaFuncaoRequest request) {
        var filme = filmes.findById(idFilme);
        var pessoa = pessoas.findById(request.idPessoa());
        var funcao = funcoes.findById(request.idFuncao());
        if (filme.isEmpty() || pessoa.isEmpty() || funcao.isEmpty()) return ResponseEntity.notFound().build();

        var vinculo = new FilmePessoaFuncao();
        vinculo.setId(new FilmePessoaFuncaoId(idFilme, request.idPessoa(), request.idFuncao()));
        vinculo.setFilme(filme.get());
        vinculo.setPessoa(pessoa.get());
        vinculo.setFuncao(funcao.get());
        vinculo.setPersonagem(request.personagem());
        return ResponseEntity.ok(equipe.save(vinculo));
    }
}
