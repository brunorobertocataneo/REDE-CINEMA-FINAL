package br.com.redecinema.controller;

import br.com.redecinema.model.Assento;
import br.com.redecinema.repository.AssentoRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/assentos")
@CrossOrigin("*")
public class AssentoController {
    private final AssentoRepository assentos;

    public AssentoController(AssentoRepository assentos) { this.assentos = assentos; }

    @GetMapping
    public List<Assento> listar(@RequestParam Integer salaId) { return assentos.findBySalaIdSalaOrderByFilaAscNumeroAsc(salaId); }

    @GetMapping("/disponiveis")
    public List<Assento> disponiveis(@RequestParam Integer salaId, @RequestParam Integer sessaoId) { return assentos.buscarDisponiveis(salaId, sessaoId); }

    @PostMapping
    public Assento criar(@RequestBody Assento assento) {
        assento.setIdAssento(null);
        return assentos.save(assento);
    }
}
