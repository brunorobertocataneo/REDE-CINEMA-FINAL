package br.com.redecinema.repository;

import br.com.redecinema.model.Assento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface AssentoRepository extends JpaRepository<Assento, Integer> {
    List<Assento> findBySalaIdSalaOrderByFilaAscNumeroAsc(Integer idSala);

    @Query("""
        select a from Assento a
        where a.sala.idSala = :idSala
        and a.idAssento not in (
            select i.assento.idAssento from Ingresso i where i.sessao.idSessao = :idSessao
        )
        order by a.fila, a.numero
    """)
    List<Assento> buscarDisponiveis(@Param("idSala") Integer idSala, @Param("idSessao") Integer idSessao);
}
