---
title: UniCash — seu dinheiro organizado, mesmo sem internet
hide:
  - navigation
  - toc
  - feedback
---

<div class="uc-landing" markdown="0">

<section class="ld-hero">
  <div class="ld-hero-texto">
    <span class="ld-selo ld-anima">Gratuito · Código aberto · Funciona sem internet</span>
    <h1 class="ld-anima">Seu dinheiro organizado,<br><span class="ld-destaque">do xerox à formatura.</span></h1>
    <p class="ld-anima">O UniCash foi pensado para ajudar estudantes universitários e famílias a organizar suas finanças, acompanhar gastos e planejar metas. O uso individual funciona com armazenamento no próprio celular, sem exigir conta ou internet.</p>
    <div class="ld-acoes ld-anima">
      <a class="ld-botao ld-botao--primario" href="entrega_unidade4/">Consultar a entrega da Unidade 4 <span aria-hidden="true">→</span></a>
      <a class="ld-botao ld-botao--secundario" href="inicio/">Ver a documentação do projeto</a>
      <a class="ld-botao ld-botao--secundario" href="#telas">Conhecer o protótipo</a>
    </div>
    <ul class="ld-numeros ld-anima" aria-label="Indicadores atualizados do projeto">
      <li><strong data-contar="67">67</strong><span>requisitos funcionais catalogados<small>52 vigentes · 7 propostos · 8 retirados</small></span></li>
      <li><strong data-contar="32">32</strong><span>RFs no núcleo do MVP<small>+ 8 condicionais</small></span></li>
      <li><strong data-contar="10">10</strong><span>reuniões registradas em ata<small>R01 a R10</small></span></li>
    </ul>
    <p class="ld-fonte-indicadores">Atualizado em 08/12/2026. <a href="entrega_unidade4/#indicadores">Critérios e fontes dos indicadores</a>.</p>
  </div>

  <div class="ld-hero-celulares" aria-hidden="true">
    <div class="ld-celular ld-celular--tras">
      <div class="ld-tela">
        <div class="ld-app-topo"><strong>Metas</strong><span>+</span></div>
        <div class="ld-cartao ld-cartao--suave"><small>3 metas ativas</small><b>R$ 3.750 de R$ 8.500</b></div>
        <div class="ld-meta"><div><b>Notebook novo</b><span>60%</span></div><i style="--p:60%"></i><small>Faltam R$ 1.400,00</small></div>
        <div class="ld-meta"><div><b>Reserva de emergência</b><span>40%</span></div><i style="--p:40%"></i><small>Faltam R$ 1.800,00</small></div>
        <div class="ld-meta"><div><b>Viagem de formatura</b><span>23%</span></div><i style="--p:23%"></i><small>Faltam R$ 1.550,00</small></div>
      </div>
    </div>
    <div class="ld-celular ld-celular--frente">
      <div class="ld-tela">
        <div class="ld-app-topo"><strong>Olá, Marina</strong><span class="ld-sync">✓ Sincronizado</span></div>
        <div class="ld-cartao">
          <small>Saldo de outubro</small>
          <b class="ld-saldo" data-dinheiro="1284.50">R$ 1.284,50</b>
          <span class="ld-pilula">● 52% da receita ainda disponível</span>
          <div class="ld-duas">
            <div><small>↑ Receitas</small><b class="ld-verde">R$ 2.450,00</b></div>
            <div><small>↓ Despesas</small><b class="ld-vermelho">R$ 1.165,50</b></div>
          </div>
        </div>
        <div class="ld-cartao">
          <small>Gastos por categoria</small>
          <div class="ld-pizza-linha">
            <span class="ld-pizza"></span>
            <ul><li><i style="background:#082F49"></i>Casa 47%</li><li><i style="background:#0E7490"></i>Alimentação 27%</li><li><i style="background:#22C55E"></i>Transporte 11%</li><li><i style="background:#BAE6FD"></i>Lazer 8%</li></ul>
          </div>
        </div>
        <nav class="ld-abas"><span class="ativo">Resumo</span><span>Movim.</span><span>Orçamento</span><span>Metas</span></nav>
      </div>
    </div>
  </div>
</section>

<section class="ld-secao" id="recursos">
  <header class="ld-cabecalho ld-revela">
    <span class="ld-rotulo">Por que o UniCash</span>
    <h2>Feito para quem administra pouco dinheiro com muito cuidado</h2>
    <p>As necessidades vieram de conversas com a cliente e com representantes de estudantes e famílias.</p>
  </header>
  <div class="ld-recursos">
    <article class="ld-recurso ld-revela"><span class="ld-icone">⚡</span><h3>Registro em poucos toques</h3><p>Lance uma despesa de xerox ou um lanche na cantina em segundos, com categoria e data já sugeridas.</p></article>
    <article class="ld-recurso ld-revela"><span class="ld-icone">🚦</span><h3>Limites em semáforo</h3><p>Cada categoria mostra verde, amarelo, laranja ou vermelho conforme o gasto se aproxima do limite definido.</p></article>
    <article class="ld-recurso ld-revela"><span class="ld-icone">🎯</span><h3>Metas que dá para ver</h3><p>A visão do produto inclui o acompanhamento de metas financeiras. O incremento de metas de gasto e investimento foi integrado ao desenvolvimento pelo UC12, com alertas e validações ainda pendentes.</p></article>
    <article class="ld-recurso ld-revela"><span class="ld-icone">📴</span><h3>Funciona sem internet</h3><p>Você pode usar o aplicativo sem criar conta. Seus dados ficam no aparelho. Se perder o celular, desinstalar o app ou limpar seus dados, poderá perder os registros que não foram sincronizados. A conta e a sincronização são opcionais.</p></article>
    <article class="ld-recurso ld-revela"><span class="ld-icone">🔒</span><h3>Controle sobre seus dados</h3><p>O núcleo financeiro foi projetado para uso sem conta; a conta e a sincronização são opcionais. A versão v1.0.0 não possui criptografia própria da base SQLite nem bloqueio de acesso no app. Desinstalação, limpeza de dados ou perda do aparelho pode causar perda dos registros não sincronizados. Consulte o <a href="requisitos_nao_funcionais/#atendimento-dos-rnfs">RNF25</a> e as <a href="entrega_unidade4/#seguranca">limitações conhecidas</a>; use dados fictícios na avaliação.</p></article>
    <article class="ld-recurso ld-revela"><span class="ld-icone">🏆</span><h3>Conquistas pelo hábito</h3><p>Selos, pontos e notificações de conquistas fazem parte do MVP. Um incremento foi integrado pelo UC13, mas os critérios completos de concessão ainda dependem de validação.</p></article>
  </div>
</section>

<section class="ld-secao" id="situacao-produto">
  <header class="ld-cabecalho ld-revela">
    <span class="ld-rotulo">Escopo e desenvolvimento</span>
    <h2>O que está previsto e o que já foi integrado</h2>
    <p>Atualizado em 08/12/2026. A visão do produto apresenta os objetivos da solução; o MVP define o recorte priorizado. A integração de código não significa que todas as regras foram implementadas ou aceitas pela cliente.</p>
  </header>
  <div class="ld-recursos">
    <article class="ld-recurso ld-revela">
      <h3>Versão disponível: v1.0.0</h3>
      <p>Release publicada em 01/12/2026 com APK anexado. Os 16 casos de uso foram integrados à <code>main</code> pelo <a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/154">PR #154</a>. O CI verde está no commit <code>396a840</code>; a associação entre APK, build do EAS e commit da tag ainda não está comprovada. <a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/releases/tag/v1.0.0">Ver a release</a> · <a href="entrega_unidade4/#versao">Detalhes da versão</a>.</p>
    </article>
    <article class="ld-recurso ld-revela">
      <h3>Núcleo do MVP</h3>
      <p>32 requisitos no núcleo confirmado e 8 condicionais. Receitas, despesas, categorias, resumo, saldos, limites, metas, conquistas e tutorial compõem o recorte individual; a presença no MVP não comprova homologação. <a href="mvp/#14-limites-do-recorte">Consultar o recorte</a>.</p>
    </article>
    <article class="ld-recurso ld-revela">
      <h3>Metas, conquistas e pendências</h3>
      <p>Os incrementos de metas (UC12) e conquistas (UC13) estão integrados, mas as regras de saldo, metas de gasto, notificações e previstos ainda têm pendências. A revisão dos objetivos e fluxos está no <a href="https://github.com/mdsreq-fga-unb/REQ-2026.2-T02-UniCash/pull/182">PR #182</a>. A situação por UC está na <a href="engenharia_de_requisitos/#situacao-da-validacao-por-caso-de-uso">matriz de ER</a>.</p>
    </article>
    <article class="ld-recurso ld-revela">
      <h3>Recuperação dos dados</h3>
      <p>A recuperação em outro aparelho depende dos dados efetivamente sincronizados. Registros pendentes podem ser perdidos; a versão não tem criptografia própria da base local. O backup por arquivo e a importação de extratos estão fora do MVP. <a href="entrega_unidade4/#seguranca">Limitações de segurança</a>.</p>
    </article>
  </div>
  <p class="ld-wireframes-link ld-revela"><a href="entrega_unidade4/">Consultar a entrega da Unidade 4: versão, CI, evidências e pendências</a></p>
  <p class="ld-aviso-entrega">A existência do APK e a integração dos 16 UCs não comprovam homologação integral. O feedback positivo atribuído a 15 dos 16 UCs é uma classificação da equipe, não 15 aceites formais.</p>
  <p>A compreensão dos riscos de perda de dados ainda deve ser validada com a cliente e os representantes dos segmentos atendidos.</p>
</section>

<section class="ld-secao ld-secao--telas" id="telas">
  <header class="ld-cabecalho ld-revela">
    <span class="ld-rotulo">O app</span>
    <h2>Telas do protótipo</h2>
    <p>As telas ilustrativas desta página, incluindo as imagens da abertura, representam a proposta visual do produto e não comprovam a implementação de cada funcionalidade. Elas seguem o wireframe navegável, com a paleta Tesouraria Teal definida no RNF38. A validação dos wireframes com as clientes permanece sem registro localizado.</p>
  </header>
  <div class="ld-galeria">
    <figure class="ld-revela">
      <div class="ld-celular">
        <div class="ld-tela">
          <div class="ld-app-topo"><strong>Movimentações</strong><span>⇪</span></div>
          <div class="ld-busca">🔍 Buscar por descrição ou valor</div>
          <div class="ld-segmento"><span class="ativo">Todas</span><span>Receitas</span><span>Despesas</span></div>
          <ul class="ld-lista">
            <li><i>M</i><div><b>Mercado Dia a Dia</b><small>Essencial · 15/10</small></div><em class="ld-vermelho">− R$ 86,30</em></li>
            <li><i>R</i><div><b>Recarga do ônibus</b><small>Essencial · 14/10</small></div><em class="ld-vermelho">− R$ 50,00</em></li>
            <li><i>B</i><div><b>Bolsa de monitoria</b><small>Receita · 10/10</small></div><em class="ld-verde">+ R$ 700,00</em></li>
            <li><i>R</i><div><b>Restaurante Universitário</b><small>Essencial · 08/10</small></div><em class="ld-vermelho">− R$ 31,20</em></li>
            <li><i>E</i><div><b>Estágio</b><small>Receita · 05/10</small></div><em class="ld-verde">+ R$ 1.200,00</em></li>
          </ul>
          <span class="ld-fab">+</span>
        </div>
      </div>
      <figcaption>Movimentações com filtros por período e categoria</figcaption>
    </figure>
    <figure class="ld-revela">
      <div class="ld-celular">
        <div class="ld-tela">
          <div class="ld-app-topo"><strong>‹ Nova despesa</strong></div>
          <div class="ld-segmento"><span class="ativo">Despesa</span><span>Receita</span></div>
          <label class="ld-campo"><small>Título</small><span>Lanche na cantina</span></label>
          <label class="ld-campo"><small>Valor</small><span>R$ 18,50</span></label>
          <label class="ld-campo"><small>Data</small><span>16/10/2026 · Hoje</span></label>
          <div class="ld-chips"><span>Fixa</span><span class="ativo">Variável</span><span>Essencial</span><span>Não essencial</span></div>
          <small class="ld-aviso">Alimentação ficará em 83% do limite.<br>Salvo primeiro no dispositivo: funciona sem internet.</small>
          <span class="ld-salvar">Salvar despesa</span>
        </div>
      </div>
      <figcaption>Registro com aviso de limite antes de salvar</figcaption>
    </figure>
    <figure class="ld-revela">
      <div class="ld-celular">
        <div class="ld-tela">
          <div class="ld-app-topo"><strong>Orçamento</strong><span>+</span></div>
          <ul class="ld-orcamento">
            <li><div><b>Alimentação</b><span>83%</span></div><i class="laranja" style="--p:83%"></i><small>R$ 330,90 de R$ 400,00</small></li>
            <li><div><b>Transporte</b><span>45%</span></div><i class="verde" style="--p:45%"></i><small>R$ 90,00 de R$ 200,00</small></li>
            <li><div><b>Lazer</b><span>96%</span></div><i class="vermelho" style="--p:96%"></i><small>R$ 96,00 de R$ 100,00</small></li>
            <li><div><b>Moradia</b><span>62%</span></div><i class="amarelo" style="--p:62%"></i><small>R$ 310,00 de R$ 500,00</small></li>
          </ul>
          <div class="ld-alerta">⚠ Lazer passou de 90% do limite deste mês.</div>
        </div>
      </div>
      <figcaption>Limites por categoria com indicador em semáforo</figcaption>
    </figure>
  </div>
</section>

<section class="ld-secao" id="wireframes">
  <header class="ld-cabecalho ld-revela">
    <span class="ld-rotulo">Do papel ao app</span>
    <h2>Wireframes de baixa fidelidade</h2>
    <p>Os primeiros esboços das telas, feitos no Figma antes do protótipo, sem ata localizada que comprove a validação com as clientes. Clique em uma tela para ampliar.</p>
  </header>
  <div class="ld-wireframes ld-revela">
    <figure><a class="glightbox" href="images/wireframes/resumo.png" data-gallery="wireframes" data-title="Resumo financeiro"><img src="images/wireframes/resumo.png" alt="Wireframe do resumo financeiro" loading="lazy"></a><figcaption>Resumo financeiro</figcaption></figure>
    <figure><a class="glightbox" href="images/wireframes/movimentacoes.png" data-gallery="wireframes" data-title="Movimentações"><img src="images/wireframes/movimentacoes.png" alt="Wireframe das movimentações" loading="lazy"></a><figcaption>Movimentações</figcaption></figure>
    <figure><a class="glightbox" href="images/wireframes/nova-despesa.png" data-gallery="wireframes" data-title="Nova despesa"><img src="images/wireframes/nova-despesa.png" alt="Wireframe do registro de despesa" loading="lazy"></a><figcaption>Nova despesa</figcaption></figure>
    <figure><a class="glightbox" href="images/wireframes/categorias.png" data-gallery="wireframes" data-title="Categorias e orçamento"><img src="images/wireframes/categorias.png" alt="Wireframe de categorias e orçamento" loading="lazy"></a><figcaption>Categorias e orçamento</figcaption></figure>
    <figure><a class="glightbox" href="images/wireframes/metas.png" data-gallery="wireframes" data-title="Metas financeiras"><img src="images/wireframes/metas.png" alt="Wireframe das metas" loading="lazy"></a><figcaption>Metas financeiras</figcaption></figure>
    <figure><a class="glightbox" href="images/wireframes/relatorios.png" data-gallery="wireframes" data-title="Relatórios"><img src="images/wireframes/relatorios.png" alt="Wireframe dos relatórios" loading="lazy"></a><figcaption>Relatórios</figcaption></figure>
    <figure><a class="glightbox" href="images/wireframes/importacao.png" data-gallery="wireframes" data-title="Importação de extrato"><img src="images/wireframes/importacao.png" alt="Wireframe da importação de extrato" loading="lazy"></a><figcaption>Importação de extrato (wireframe histórico, fora do MVP)</figcaption></figure>
  </div>
  <p class="ld-wireframes-link ld-revela"><a href="https://www.figma.com/design/FCpcvcFIixiiutEYruNAJe/" target="_blank" rel="noopener">Abrir o wireframe navegável no Figma ↗</a></p>
</section>

<section class="ld-secao" id="video">
  <header class="ld-cabecalho ld-revela">
    <span class="ld-rotulo">Em vídeo</span>
    <h2>O UniCash em 20 segundos</h2>
  </header>
  <div class="ld-video ld-revela">
    <video controls playsinline preload="metadata" poster="videos/unicash-lancamento-capa.jpg" aria-label="Vídeo de lançamento do UniCash">
      <source src="videos/unicash-lancamento.mp4" type="video/mp4">
      Seu navegador não reproduz vídeos. <a href="videos/unicash-lancamento.mp4">Baixe o vídeo</a>.
    </video>
  </div>
  <p class="ld-video-mais ld-revela">Quer a apresentação completa da visão do produto? <a href="https://www.youtube.com/watch?v=3qLZkL-_ePc" target="_blank" rel="noopener">Assista no YouTube ↗</a></p>
  <p class="ld-video-mais ld-revela">O vídeo final da Unidade 4 ainda não foi identificado. <a href="entrega_unidade4/#video">Consultar a situação da gravação final</a>.</p>
</section>

<section class="ld-final ld-revela">
  <h2>Quer ver como o projeto está sendo construído?</h2>
  <p>A documentação reúne o problema, os requisitos, o MVP, os casos de uso, as atas das reuniões e o processo de engenharia.</p>
  <a class="ld-botao ld-botao--primario" href="inicio/">Ir para a documentação <span aria-hidden="true">→</span></a>
</section>

</div>
