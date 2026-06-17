package br.com.redecinema.controller;

import br.com.redecinema.model.*;
import br.com.redecinema.repository.*;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/cadastros")
@CrossOrigin("*")
public class CadastroController {
    private final RedeCinemaRepository redes;
    private final CinemaUnidadeRepository unidades;
    private final SalaRepository salas;
    private final GeneroRepository generos;
    private final PessoaRepository pessoas;
    private final FuncaoRepository funcoes;

    public CadastroController(RedeCinemaRepository redes, CinemaUnidadeRepository unidades, SalaRepository salas,
                              GeneroRepository generos, PessoaRepository pessoas, FuncaoRepository funcoes) {
        this.redes = redes;
        this.unidades = unidades;
        this.salas = salas;
        this.generos = generos;
        this.pessoas = pessoas;
        this.funcoes = funcoes;
    }

    @GetMapping("/redes") public List<RedeCinema> listarRedes() { return redes.findAll(); }
    @PostMapping("/redes") public RedeCinema criarRede(@RequestBody RedeCinema rede) { rede.setIdRedeCinema(null); return redes.save(rede); }
    @GetMapping("/redes/{id}") public ResponseEntity<RedeCinema> buscarRede(@PathVariable Integer id) { return redes.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }

    @GetMapping("/unidades") public List<CinemaUnidade> listarUnidades() { return unidades.findAll(); }
    @GetMapping("/redes/{idRede}/unidades") public List<CinemaUnidade> unidadesPorRede(@PathVariable Integer idRede) { return unidades.findByRedeCinemaIdRedeCinema(idRede); }
    @PostMapping("/unidades") public CinemaUnidade criarUnidade(@RequestBody CinemaUnidade unidade) { unidade.setIdCinemaUnidade(null); return unidades.save(unidade); }

    @GetMapping("/salas") public List<Sala> listarSalas(@RequestParam(required = false) Integer unidadeId) { return unidadeId == null ? salas.findAll() : salas.findByUnidadeIdCinemaUnidade(unidadeId); }
    @PostMapping("/salas") public Sala criarSala(@RequestBody Sala sala) { sala.setIdSala(null); return salas.save(sala); }

    @GetMapping("/generos") public List<Genero> listarGeneros() { return generos.findAll(); }
    @PostMapping("/generos") public Genero criarGenero(@RequestBody Genero genero) { genero.setIdGenero(null); return generos.save(genero); }

    @GetMapping("/pessoas") public List<Pessoa> listarPessoas() { return pessoas.findAll(); }
    @PostMapping("/pessoas") public Pessoa criarPessoa(@RequestBody Pessoa pessoa) { pessoa.setIdPessoa(null); return pessoas.save(pessoa); }

    @GetMapping("/funcoes") public List<Funcao> listarFuncoes() { return funcoes.findAll(); }
    @PostMapping("/funcoes") public Funcao criarFuncao(@RequestBody Funcao funcao) { funcao.setIdFuncao(null); return funcoes.save(funcao); }
}
