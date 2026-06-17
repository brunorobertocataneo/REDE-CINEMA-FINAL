package br.com.redecinema.controller;

import br.com.redecinema.dto.IngressoRequest;
import br.com.redecinema.model.Ingresso;
import br.com.redecinema.repository.AssentoRepository;
import br.com.redecinema.repository.IngressoRepository;
import br.com.redecinema.repository.SessaoRepository;
import br.com.redecinema.repository.UsuarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/ingressos")
@CrossOrigin("*")
public class IngressoController {
    private final IngressoRepository ingressos;
    private final SessaoRepository sessoes;
    private final AssentoRepository assentos;
    private final UsuarioRepository usuarios;

    public IngressoController(IngressoRepository ingressos, SessaoRepository sessoes, AssentoRepository assentos,
                              UsuarioRepository usuarios) {
        this.ingressos = ingressos;
        this.sessoes = sessoes;
        this.assentos = assentos;
        this.usuarios = usuarios;
    }

    @GetMapping
    public List<Ingresso> listar(@RequestParam(required = false) Integer usuarioId) {
        if (usuarioId != null) {
            return ingressos.findByUsuarioIdUsuarioOrderByDataCompraDesc(usuarioId);
        }
        return ingressos.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ingresso> buscar(@PathVariable Integer id) {
        return ingressos.findById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> criar(@RequestBody IngressoRequest request) {
        var sessao = sessoes.findById(request.idSessao());
        var assento = assentos.findById(request.idAssento());
        Optional<br.com.redecinema.model.Usuario> usuario = request.idUsuario() == null
            ? Optional.empty()
            : usuarios.findById(request.idUsuario());

        if (sessao.isEmpty() || assento.isEmpty() || usuario.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        if (ingressos.existsBySessaoIdSessaoAndAssentoIdAssento(request.idSessao(), request.idAssento())) {
            return ResponseEntity.badRequest().body("Assento ja reservado para esta sessao.");
        }

        Ingresso ingresso = new Ingresso();
        ingresso.setSessao(sessao.get());
        ingresso.setAssento(assento.get());
        ingresso.setUsuario(usuario.get());
        ingresso.setValorPago(request.valorPago() == null ? new BigDecimal("32.00") : request.valorPago());
        ingresso.setDataCompra(LocalDateTime.now());
        ingresso.setStatusIngresso("Vendido");

        Ingresso salvo = ingressos.save(ingresso);
        return ResponseEntity.ok(java.util.Map.of(
            "idIngresso", salvo.getIdIngresso(),
            "status", salvo.getStatusIngresso()
        ));
    }
}
