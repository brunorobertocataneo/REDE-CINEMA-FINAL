/* Vision Cinemas: demonstracao isolada, exclusivamente no GitHub Pages. */
(() => {
  if (!location.hostname.endsWith('.github.io')) return;
  const original = window.fetch.bind(window);
  const read = (key, fallback) => { try { return JSON.parse(sessionStorage.getItem('visionDemo:' + key)) ?? fallback; } catch { return fallback; } };
  const write = (key, data) => sessionStorage.setItem('visionDemo:' + key, JSON.stringify(data));
  const seeds = [
    [1,'Planeta dos Macacos: O Reinado',145,'14','planeta-dos-macacos-cartaz.jpeg','planeta-dos-macacos.png','Uma nova era se inicia apos o reinado de Cesar.'],
    [2,'Divertida Mente 2',96,'Livre','divertida-mente-2.jpeg','','Novas emocoes chegam para transformar a vida de Riley.'],
    [3,'Um Lugar Silencioso: Dia Um',99,'14','um-lugar-silencioso-dia-um-cartaz.jpeg','','No primeiro dia da invasao, qualquer som pode ser fatal.'],
    [4,'Carros',117,'Livre','carros-cartaz.jpeg','mcqueen.png','Relampago McQueen descobre o valor da amizade.'],
    [5,'Jurassic Park III',92,'12','jurassic-park-III-cartaz.jpeg','espinossauro.png','Uma aventura em uma ilha de dinossauros.'],
    [6,'Bad Boys: Ate o Fim',115,'16','bad-boys-ate-o-fim-cartaz.jpeg','badboys.png','Dois policiais enfrentam uma nova missao.']
  ].map(([idFilme,tituloBrasil,duracaoMinutos,classificacaoIndicativa,poster,destaque,sinopse])=>({idFilme,tituloBrasil,duracaoMinutos,classificacaoIndicativa,sinopse,imagemPoster:'assets/img/poster/'+poster,imagemDestaque:destaque?'assets/img/showcase/'+destaque:''}));
  const units=['Cacador','Videira','Fraiburgo','Rio do Sul','Curitibanos'].map((cidade,i)=>({idCinemaUnidade:i+1,cidade,nomeFantasia:'Vision Cinemas '+cidade,estado:'SC',logradouro:'Endereco demonstrativo',bairro:'Centro'}));
  const films=()=>read('films',seeds);
  const tickets=()=>read('tickets',[]);
  const user={idUsuario:1,nome:'Cliente Demo',email:'demo@example.invalid'};
  const employee={idFuncionario:1,nome:'Funcionario Demo',email:'demo@example.invalid',unidade:'Cacador',cargo:'Atendimento'};
  const safeText = v => String(v ?? '').replace(/[<>&"']/g,'').slice(0,300);
  function sessions(){
    const d=new Date(); const date=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
    return films().flatMap(filme=>units.flatMap(unidade=>['15:05','19:30','21:35'].map((time,i)=>({idSessao:filme.idFilme*100+unidade.idCinemaUnidade*10+i,inicio:date+'T'+time+':00',valorBase:32,idioma:'Dublado',tipoExibicao:'2D',filme,sala:{idSala:unidade.idCinemaUnidade,numeroSala:1,unidade}}))));
  }
  function seats(salaId){return Array.from({length:60},(_,i)=>({idAssento:Number(salaId)*100+i+1,fila:'ABCDEF'[Math.floor(i/10)],numero:i%10+1,ativo:true}));}
  const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
  window.fetch=async(input,options={})=>{
    const url=new URL(typeof input==='string'?input:input.url||String(input),location.href);
    if(url.origin!=='http://localhost:8080') return original(input,options);
    const p=url.pathname, q=url.searchParams, method=(options.method||'GET').toUpperCase();
    let body={}; try {body=JSON.parse(options.body||'{}');}catch{}
    if(p==='/cadastros/unidades')return json(units);
    if(p==='/filmes'&&method==='GET')return json(films());
    if(p==='/filmes'&&method==='POST'){
      const idsAtivos = films().map(filme => filme.idFilme);
      const idsComIngressos = tickets().map(ticket => ticket.sessao?.filme?.idFilme || 0);
      const idFilme = Math.max(0, ...idsAtivos, ...idsComIngressos) + 1;
      const next={idFilme,tituloBrasil:safeText(body.tituloBrasil),tituloOriginal:safeText(body.tituloOriginal),sinopse:safeText(body.sinopse),generoDescricao:safeText(body.generoDescricao),direcao:safeText(body.direcao),duracaoMinutos:Number(body.duracaoMinutos)||90,classificacaoIndicativa:safeText(body.classificacaoIndicativa)||'Livre',imagemPoster:'assets/logo.png'};
      write('films',[...films(),next]);return json(next,201);
    }
    if(/^\/filmes\/\d+$/.test(p)){
      const id=Number(p.split('/').pop());
      if(method==='DELETE'){write('films',films().filter(f=>f.idFilme!==id));return json({});}
      const f=films().find(f=>f.idFilme===id);return f?json(f):json({},404);
    }
    if(p==='/sessoes')return json(sessions().filter(s=>(!q.has('filmeId')||s.filme.idFilme===Number(q.get('filmeId')))&&(!q.has('unidadeId')||s.sala.unidade.idCinemaUnidade===Number(q.get('unidadeId')))&&(!q.has('salaId')||s.sala.idSala===Number(q.get('salaId')))));
    if(p==='/assentos'||p==='/assentos/disponiveis'){
      const all=seats(q.get('salaId'));
      return json(p==='/assentos'?all:all.filter(a=>!tickets().some(t=>t.sessao.idSessao===Number(q.get('sessaoId'))&&t.assento.idAssento===a.idAssento)));
    }
    if(p==='/ingressos'&&method==='GET')return json(tickets());
    if(p==='/ingressos'&&method==='POST'){
      const sessao=sessions().find(s=>s.idSessao===Number(body.idSessao));
      const assento=sessao&&seats(sessao.sala.idSala).find(a=>a.idAssento===Number(body.idAssento));
      const comprados = tickets();
      if(!assento||comprados.some(t=>t.sessao.idSessao===sessao.idSessao&&t.assento.idAssento===assento.idAssento))return new Response('Assento indisponivel na demonstracao',{status:409});
      const idIngresso = comprados.reduce(
        (proximo, ticket) => Math.max(proximo, Number(ticket.idIngresso) + 1),
        Date.now()
      );
      const ticket={idIngresso,sessao,assento,valorPago:32,statusIngresso:'Vendido'};
      write('tickets',[...comprados,ticket]);return json(ticket,201);
    }
    if(p.startsWith('/auth/'))return json(p.includes('/funcionario/')?employee:user);
    return json({erro:'Operacao nao disponivel na demonstracao'},404);
  };
  // Acesso ficticio: nenhuma credencial ou dado pessoal e necessario.
  localStorage.setItem('usuarioLogado',JSON.stringify(user));
  localStorage.setItem('visionFuncionarioLogado','true');
  localStorage.setItem('visionFuncionarioId','1');
  localStorage.setItem('visionFuncionarioNome',employee.nome);
  localStorage.setItem('visionFuncionarioUnidade',employee.unidade);
  localStorage.setItem('visionFuncionarioCargo',employee.cargo);
  document.addEventListener('DOMContentLoaded',()=>{
    const banner=document.createElement('div');
    banner.setAttribute('role','status');
    banner.style.cssText='position:relative;z-index:1000;background:#f5c451;color:#161616;text-align:center;padding:10px 16px;font:600 13px/1.5 system-ui';
    banner.textContent='MODO DEMONSTRACAO • Dados ficticios, sem pagamentos reais ou emissao fiscal. Nao informe dados pessoais.';
    const reset=document.createElement('button');
    reset.type='button';reset.textContent='Reiniciar demo';reset.style.cssText='margin-left:12px;padding:4px 10px;cursor:pointer';
    reset.onclick=()=>{for(const key of ['films','tickets'])sessionStorage.removeItem('visionDemo:'+key);for(const key of ['notasFiscais','visionVitrinePersonalizada','visionUnidadeSelecionada'])localStorage.removeItem(key);location.href='index.html';};
    banner.append(reset);document.body.prepend(banner);
    if(/\/(login|cadastro|funcionario-login)\.html$/.test(location.pathname)){
      const employeePage=location.pathname.endsWith('funcionario-login.html');
      const link=document.createElement('a');link.href=employeePage?'funcionario.html':'index.html';link.textContent='Entrar com conta de demonstracao';link.style.cssText='display:block;text-align:center;margin:15px;color:#f5c451;font-weight:bold';
      banner.after(link);
      document.querySelectorAll('form').forEach(form=>{form.hidden=true;form.style.display='none';});
    }
  });
})();
