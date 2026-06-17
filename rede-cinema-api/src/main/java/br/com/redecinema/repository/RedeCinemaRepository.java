package br.com.redecinema.repository;

import br.com.redecinema.model.RedeCinema;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RedeCinemaRepository extends JpaRepository<RedeCinema, Integer> {}
