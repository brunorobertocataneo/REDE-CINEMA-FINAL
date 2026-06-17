package br.com.redecinema.repository;

import br.com.redecinema.model.FilmePessoaFuncao;
import br.com.redecinema.model.FilmePessoaFuncaoId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FilmePessoaFuncaoRepository extends JpaRepository<FilmePessoaFuncao, FilmePessoaFuncaoId> {}
