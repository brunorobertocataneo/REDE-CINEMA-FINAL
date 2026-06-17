package br.com.redecinema.repository;

import br.com.redecinema.model.Sessao;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SessaoRepository extends JpaRepository<Sessao, Integer> {
    List<Sessao> findByFilmeIdFilme(Integer idFilme);
    List<Sessao> findBySalaIdSala(Integer idSala);
    List<Sessao> findByFilmeIdFilmeAndSalaIdSala(Integer idFilme, Integer idSala);
    List<Sessao> findByFilmeIdFilmeAndSalaUnidadeIdCinemaUnidade(Integer idFilme, Integer idCinemaUnidade);
    List<Sessao> findBySalaUnidadeIdCinemaUnidade(Integer idCinemaUnidade);
    void deleteByFilmeIdFilme(Integer idFilme);
}