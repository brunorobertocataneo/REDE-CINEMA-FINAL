package br.com.redecinema.repository;

import br.com.redecinema.model.Ingresso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface IngressoRepository extends JpaRepository<Ingresso, Integer> {
    boolean existsBySessaoIdSessaoAndAssentoIdAssento(Integer idSessao, Integer idAssento);
    List<Ingresso> findByUsuarioIdUsuarioOrderByDataCompraDesc(Integer idUsuario);
    void deleteBySessaoFilmeIdFilme(Integer idFilme);
}