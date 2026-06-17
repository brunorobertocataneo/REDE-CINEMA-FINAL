package br.com.redecinema.controller;

import br.com.redecinema.dto.CadastroFuncionarioRequest;
import br.com.redecinema.dto.CadastroUsuarioRequest;
import br.com.redecinema.dto.FuncionarioResponse;
import br.com.redecinema.dto.LoginRequest;
import br.com.redecinema.dto.UsuarioResponse;
import br.com.redecinema.model.Funcionario;
import br.com.redecinema.model.Usuario;
import br.com.redecinema.repository.FuncionarioRepository;
import br.com.redecinema.repository.UsuarioRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/auth")
@CrossOrigin("*")
public class AuthController {
    private final UsuarioRepository usuarios;
    private final FuncionarioRepository funcionarios;

    public AuthController(UsuarioRepository usuarios, FuncionarioRepository funcionarios) {
        this.usuarios = usuarios;
        this.funcionarios = funcionarios;
    }

    @PostMapping("/cadastro")
    public ResponseEntity<?> cadastrar(@RequestBody CadastroUsuarioRequest request) {
        String email = normalizarEmail(request.email());
        String cpf = normalizarNumeros(request.cpf());

        if (request.nome() == null || request.nome().trim().length() < 3 || cpf.length() != 11 || email.isBlank()
            || request.senha() == null || request.senha().length() < 6) {
            return ResponseEntity.badRequest().body("Dados de cadastro invalidos.");
        }

        if (usuarios.existsByLogin(email)) {
            return ResponseEntity.badRequest().body("Este e-mail ja esta cadastrado.");
        }

        if (usuarios.existsByCpf(cpf)) {
            return ResponseEntity.badRequest().body("Este CPF ja esta cadastrado.");
        }

        Usuario usuario = new Usuario();
        usuario.setNomeCompleto(request.nome().trim());
        usuario.setCpf(cpf);
        usuario.setLogin(email);
        usuario.setSenhaHash(request.senha());
        usuario.setAtivo(true);
        usuario.setDataCadastro(LocalDateTime.now());

        return ResponseEntity.ok(UsuarioResponse.from(usuarios.save(usuario)));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        String email = normalizarEmail(request.email());

        return usuarios.findByLogin(email)
            .filter(Usuario::getAtivo)
            .filter(usuario -> usuario.getSenhaHash().equals(request.senha()))
            .<ResponseEntity<?>>map(usuario -> ResponseEntity.ok(UsuarioResponse.from(usuario)))
            .orElseGet(() -> ResponseEntity.badRequest().body("E-mail ou senha invalidos."));
    }

    @PostMapping("/funcionario/cadastro")
    public ResponseEntity<?> cadastrarFuncionario(@RequestBody CadastroFuncionarioRequest request) {
        String email = normalizarEmail(request.email());
        String cpf = normalizarNumeros(request.cpf());
        String telefone = normalizarNumeros(request.telefone());
        String unidade = request.unidade() == null ? "" : request.unidade().trim();
        String cargo = request.cargo() == null || request.cargo().isBlank() ? "Atendimento" : request.cargo().trim();

        if (request.nome() == null || request.nome().trim().length() < 3 || cpf.length() != 11 || email.isBlank()
            || telefone.length() < 10 || unidade.isBlank() || request.senha() == null || request.senha().length() < 6) {
            return ResponseEntity.badRequest().body("Dados de funcionario invalidos.");
        }

        if (funcionarios.existsByEmail(email)) {
            return ResponseEntity.badRequest().body("Este e-mail ja esta cadastrado para funcionario.");
        }

        if (funcionarios.existsByCpf(cpf)) {
            return ResponseEntity.badRequest().body("Este CPF ja esta cadastrado para funcionario.");
        }

        Funcionario funcionario = new Funcionario();
        funcionario.setNomeCompleto(request.nome().trim());
        funcionario.setCpf(cpf);
        funcionario.setEmail(email);
        funcionario.setTelefone(telefone);
        funcionario.setUnidade(unidade);
        funcionario.setCargo(cargo);
        funcionario.setSenhaHash(request.senha());
        funcionario.setAtivo(true);
        funcionario.setDataCadastro(LocalDateTime.now());

        return ResponseEntity.ok(FuncionarioResponse.from(funcionarios.save(funcionario)));
    }

    @PostMapping("/funcionario/login")
    public ResponseEntity<?> loginFuncionario(@RequestBody LoginRequest request) {
        String acesso = request.email() == null ? "" : request.email().trim().toLowerCase();
        String cpf = normalizarNumeros(acesso);

        return (cpf.length() == 11 ? funcionarios.findByCpf(cpf) : funcionarios.findByEmail(acesso))
            .filter(Funcionario::getAtivo)
            .filter(funcionario -> funcionario.getSenhaHash().equals(request.senha()))
            .<ResponseEntity<?>>map(funcionario -> ResponseEntity.ok(FuncionarioResponse.from(funcionario)))
            .orElseGet(() -> ResponseEntity.badRequest().body("Funcionario ou senha invalidos."));
    }

    private String normalizarEmail(String valor) {
        return valor == null ? "" : valor.trim().toLowerCase();
    }

    private String normalizarNumeros(String valor) {
        return valor == null ? "" : valor.replaceAll("\\D", "");
    }
}
