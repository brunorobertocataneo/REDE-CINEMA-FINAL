package br.com.redecinema.repository;

import br.com.redecinema.model.CinemaUnidade;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CinemaUnidadeRepository extends JpaRepository<CinemaUnidade, Integer> {
    List<CinemaUnidade> findByRedeCinemaIdRedeCinema(Integer idRedeCinema);
}
