package br.com.redecinema.repository;

import br.com.redecinema.model.Sala;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SalaRepository extends JpaRepository<Sala, Integer> {
    List<Sala> findByUnidadeIdCinemaUnidade(Integer idCinemaUnidade);
}
