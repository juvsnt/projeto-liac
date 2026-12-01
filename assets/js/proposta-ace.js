(function () {
  'use strict';

  var FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/juvenalneto@unemat.br';
  var DESTINATARIO = 'juvenalneto@unemat.br';

  /* ==========================================================================
   * Dados das opções (mesma ordem exigida pela especificação do formulário)
   * ========================================================================== */

  var OPCOES = {
    fase: ['1ª fase', '2ª fase', '3ª fase', '4ª fase', '5ª fase', '6ª fase', '7ª fase', '8ª fase', 'Outra situação'],
    aceAnterior: ['Sim', 'Não', 'Não tenho certeza'],
    siteConsultado: ['Sim, consultei e li as informações.', 'Consultei parcialmente.', 'Ainda não consultei.'],
    compreendeu: [
      'Sim, compreendi.',
      'Compreendi parcialmente e gostaria de receber orientação.',
      'Ainda tenho dúvidas sobre como as atividades serão desenvolvidas.'
    ],
    objetivo: [
      'Diagnosticar, de forma participativa, as necessidades relacionadas à inclusão e transformação digital dos públicos atendidos pelo projeto.',
      'Promover ações de formação e capacitação tecnológica junto à comunidade.',
      'Desenvolver, de forma colaborativa, soluções computacionais e tecnologias sociais para apoiar a transformação digital da comunidade.',
      'Sistematizar, divulgar e avaliar os resultados das ações extensionistas.'
    ],
    atividades: [
      'Organização das ações, definição dos instrumentos de trabalho e planejamento.',
      'Divulgação do projeto e aproximação com organizações parceiras e comunidade.',
      'Reuniões, entrevistas, questionários, visitas e rodas de conversa para identificação colaborativa das demandas.',
      'Organização de oficinas, cursos e mentorias.',
      'Desenvolvimento de apostilas, apresentações, vídeos e conteúdos educativos.',
      'Execução das atividades formativas com a comunidade.',
      'Definição conjunta das soluções com os participantes.',
      'Desenvolvimento participativo de sistemas, protótipos, ferramentas e materiais tecnológicos.',
      'Testes, avaliações, melhorias e devolutivas junto à comunidade.',
      'Organização das evidências, indicadores e documentação do projeto.',
      'Divulgação científica, notícias, mídias digitais e socialização das ações.',
      'Aplicação dos instrumentos de avaliação e análise dos resultados obtidos.',
      'Consolidação dos resultados e elaboração do relatório final.'
    ],
    publico: [
      'Estudantes da Educação Básica',
      'Professores ou profissionais da Educação',
      'Órgão ou instituição pública',
      'Empresa, pequeno negócio ou empreendedor',
      'Organização social ou comunitária',
      'Profissionais/autônomos',
      'Comunidade em geral',
      'Outro público externo',
      'O público ainda será definido em conjunto com a coordenação do Projeto LIAC'
    ],
    resultados: [
      'Software ou aplicação',
      'Site ou sistema web',
      'Protótipo computacional',
      'Ferramenta tecnológica',
      'Material didático',
      'Apostila/manual/tutorial',
      'Apresentação',
      'Vídeo ou conteúdo digital',
      'Oficina',
      'Minicurso',
      'Mentoria/capacitação',
      'Diagnóstico ou levantamento',
      'Relatório técnico',
      'Material de divulgação',
      'Documentação técnica',
      'Dados/resultados de avaliação',
      'Outro produto compatível com a atividade'
    ],
    recursos: ['Sim', 'Não', 'Ainda não sei'],
    declaracoes: [
      'Declaro que as informações apresentadas nesta proposta são verdadeiras.',
      'Declaro que li e estou ciente dos objetivos e da metodologia do Projeto LIAC.',
      'Estou ciente de que minha atividade deverá estar vinculada aos objetivos e às atividades previstas no Projeto LIAC.',
      'Estou ciente de que a atividade deverá possuir caráter extensionista e envolver interação com público externo à Universidade.',
      'Comprometo-me a executar as atividades previstas no plano de trabalho que vier a ser aprovado.',
      'Comprometo-me a manter registros e evidências das atividades realizadas.',
      'Comprometo-me a apresentar, ao final, os produtos, resultados e documentos necessários à avaliação da atividade.',
      'Estou ciente de que a submissão desta proposta não implica sua aprovação automática nem garante a creditação da carga horária solicitada.',
      'Estou ciente de que a carga horária considerada para fins de ACE dependerá das atividades efetivamente desenvolvidas, comprovadas e validadas conforme as normas institucionais.'
    ]
  };

  var TITULOS_SECAO = {
    '1': 'Identificação do discente',
    '2': 'Conhecimento e ciência sobre o Projeto LIAC',
    '3': 'Vinculação da proposta ao Projeto LIAC',
    '4': 'Descrição da proposta individual',
    '5': 'Público e interação com a comunidade',
    '6': 'Plano de trabalho e carga horária',
    '7': 'Resultados e entregas',
    '8': 'Recursos e apoio necessários',
    '8.1': 'Recursos e apoio necessários (detalhamento)',
    '9': 'Ciência e compromisso do discente'
  };

  var ORDEM_SECOES = ['1', '2', '3', '4', '5', '6', '7', '8', '8.1', '9'];

  /* ==========================================================================
   * Renderização das opções dinâmicas (radio/checkbox/select)
   * ========================================================================== */

  function criarOpcoes(containerId, name, opcoes, tipo, requiredEach) {
    var container = document.getElementById(containerId);
    if (!container) return;
    opcoes.forEach(function (texto, i) {
      var label = document.createElement('label');
      label.className = tipo === 'radio' ? 'ace-radio' : 'ace-checkbox';
      var input = document.createElement('input');
      input.type = tipo;
      input.name = name;
      input.id = name + '_' + i;
      input.value = texto;
      if (requiredEach) input.required = true;
      var span = document.createElement('span');
      span.textContent = texto;
      label.appendChild(input);
      label.appendChild(span);
      container.appendChild(label);
    });
  }

  criarOpcoes('grupoFase', 'fase', OPCOES.fase, 'radio', true);
  criarOpcoes('grupoAceAnterior', 'aceAnterior', OPCOES.aceAnterior, 'radio', true);
  criarOpcoes('grupoSiteConsultado', 'siteConsultado', OPCOES.siteConsultado, 'radio', true);
  criarOpcoes('grupoCompreendeu', 'compreendeu', OPCOES.compreendeu, 'radio', true);
  criarOpcoes('grupoObjetivo', 'objetivo', OPCOES.objetivo, 'radio', true);
  criarOpcoes('grupoPublico', 'publico', OPCOES.publico, 'radio', true);
  criarOpcoes('grupoResultados', 'resultadosProdutos', OPCOES.resultados, 'checkbox', false);
  criarOpcoes('grupoRecursos', 'recursosNecessarios', OPCOES.recursos, 'radio', true);
  criarOpcoes('grupoDeclaracoes', 'declaracoes', OPCOES.declaracoes, 'checkbox', true);

  var selectAtividade = document.getElementById('atividadeVinculada');
  OPCOES.atividades.forEach(function (texto) {
    var opt = document.createElement('option');
    opt.value = texto;
    opt.textContent = texto;
    selectAtividade.appendChild(opt);
  });

  /* ==========================================================================
   * Navegação entre etapas
   * ========================================================================== */

  var form = document.getElementById('aceForm');
  var backBtn = document.getElementById('aceBack');
  var nextBtn = document.getElementById('aceNext');
  var progressText = document.getElementById('aceProgressText');
  var progressTitle = document.getElementById('aceProgressTitle');
  var progressFill = document.getElementById('aceProgressFill');
  var progressWrap = document.getElementById('aceProgress');
  var erroResultados = document.getElementById('erroResultados');

  var historico = ['1'];
  var etapaAtual = '1';
  var TOTAL_SECOES_VISIVEIS = 9;

  function numeroVisivel(step) {
    return step === '8.1' ? '8' : step;
  }

  function getFieldset(step) {
    return document.querySelector('.ace-step[data-step="' + step + '"]');
  }

  function atualizarProgresso(step) {
    var n = numeroVisivel(step);
    progressText.textContent = 'Seção ' + n + ' de ' + TOTAL_SECOES_VISIVEIS;
    progressTitle.textContent = TITULOS_SECAO[step];
    progressFill.style.width = (Number(n) / TOTAL_SECOES_VISIVEIS * 100) + '%';
  }

  function atualizarBotoes() {
    backBtn.hidden = historico.length <= 1;
    if (etapaAtual === '9') {
      nextBtn.innerHTML = 'Enviar proposta <svg class="icon"><use href="#icon-check"/></svg>';
    } else {
      nextBtn.innerHTML = 'Avançar <svg class="icon"><use href="#icon-arrow-right"/></svg>';
    }
  }

  function mostrarEtapa(step, rolar) {
    document.querySelectorAll('.ace-step').forEach(function (fs) {
      var ativo = fs.getAttribute('data-step') === step;
      fs.disabled = !ativo;
      fs.hidden = !ativo;
    });
    atualizarProgresso(step);
    atualizarBotoes();
    document.getElementById('aceSubmitError').hidden = true;
    if (rolar !== false) progressWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function proximaEtapa(atual) {
    if (atual === '8') {
      var marcado = document.querySelector('input[name="recursosNecessarios"]:checked');
      return marcado && marcado.value === 'Sim' ? '8.1' : '9';
    }
    var idx = ORDEM_SECOES.indexOf(atual);
    return ORDEM_SECOES[idx + 1] || null;
  }

  backBtn.addEventListener('click', function () {
    if (historico.length <= 1) return;
    historico.pop();
    etapaAtual = historico[historico.length - 1];
    mostrarEtapa(etapaAtual);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fs = getFieldset(etapaAtual);

    if (etapaAtual === '7') {
      var algumMarcado = !!fs.querySelector('input[name="resultadosProdutos"]:checked');
      erroResultados.hidden = algumMarcado;
      if (!algumMarcado) return;
    }

    // fieldset.reportValidity() is always trivially true (fieldsets never
    // participate in constraint validation themselves), so we must validate
    // against the <form>. Other steps' fields are excluded automatically
    // because their fieldset is disabled.
    if (!form.reportValidity()) return;

    if (etapaAtual === '9') {
      enviarFormulario();
      return;
    }

    var proxima = proximaEtapa(etapaAtual);
    if (!proxima) return;
    historico.push(proxima);
    etapaAtual = proxima;
    mostrarEtapa(etapaAtual);
  });

  /* ==========================================================================
   * Contador de caracteres (Pergunta 13 — mínimo de 200)
   * ========================================================================== */

  var descricaoProposta = document.getElementById('descricaoProposta');
  var contador = document.querySelector('.ace-charcount[data-target="descricaoProposta"]');
  function atualizarContador() {
    var len = descricaoProposta.value.length;
    contador.textContent = len + ' / 200 caracteres';
    contador.classList.toggle('ace-charcount--ok', len >= 200);
  }
  descricaoProposta.addEventListener('input', atualizarContador);
  atualizarContador();

  /* ==========================================================================
   * Envio final (FormSubmit AJAX, com fallback via mailto)
   * ========================================================================== */

  function valorMarcado(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function valoresMarcados(name) {
    return Array.prototype.slice.call(document.querySelectorAll('input[name="' + name + '"]:checked'))
      .map(function (el) { return el.value; });
  }

  function montarRespostas() {
    var recursos = valorMarcado('recursosNecessarios');
    return {
      'Nome completo': document.getElementById('nome').value.trim(),
      'Número de matrícula': document.getElementById('matricula').value.trim(),
      'E-mail institucional': document.getElementById('email').value.trim(),
      'Telefone/WhatsApp': document.getElementById('telefone').value.trim(),
      'Fase do curso': valorMarcado('fase'),
      'Já realizou ACE anteriormente': valorMarcado('aceAnterior'),
      'Consultou o site do Projeto LIAC': valorMarcado('siteConsultado'),
      'Compreendeu objetivos/metodologia': valorMarcado('compreendeu'),
      'Ciência do período do projeto (10/08/2026 a 10/08/2027)': document.getElementById('cienciaPeriodo').checked ? 'Estou ciente.' : '',
      'Objetivo principal vinculado': valorMarcado('objetivo'),
      'Atividade do Projeto LIAC vinculada': document.getElementById('atividadeVinculada').value,
      'Título provisório da proposta': document.getElementById('tituloProposta').value.trim(),
      'Descrição da proposta': document.getElementById('descricaoProposta').value.trim(),
      'Público externo prioritário': valorMarcado('publico'),
      'Comunidade/instituição específica': document.getElementById('comunidadeEspecifica').value.trim() || '(não informado)',
      'Forma de interação com a comunidade': document.getElementById('interacaoComunidade').value.trim(),
      'Carga horária total proposta (horas)': document.getElementById('cargaHorariaTotal').value,
      'Distribuição da carga horária': document.getElementById('distribuicaoCargaHoraria').value.trim(),
      'Data prevista de início': document.getElementById('dataInicio').value,
      'Data prevista de conclusão': document.getElementById('dataFim').value,
      'Resultados/produtos esperados': valoresMarcados('resultadosProdutos').join('; '),
      'Descrição do que será entregue': document.getElementById('descricaoEntrega').value.trim(),
      'Recursos/apoio necessário do Projeto LIAC/UNEMAT': recursos,
      'Detalhamento dos recursos/apoios necessários': recursos === 'Sim' ? document.getElementById('recursosDescricao').value.trim() : '(não se aplica)',
      'Declarações finais de ciência e compromisso': 'As 9 declarações foram lidas e marcadas.'
    };
  }

  function montarPayloadFormSubmit(respostas) {
    var payload = {
      _subject: 'Nova Proposta Individual de ACE — Projeto LIAC',
      _template: 'table',
      _captcha: 'false',
      _replyto: respostas['E-mail institucional'],
      _honey: document.querySelector('.ace-honeypot').value
    };
    Object.keys(respostas).forEach(function (chave) { payload[chave] = respostas[chave]; });
    return payload;
  }

  function montarMailtoFallback(respostas) {
    var linhas = Object.keys(respostas).map(function (chave) {
      return chave + ': ' + respostas[chave];
    });
    var assunto = 'Proposta Individual de ACE - Projeto LIAC - ' + respostas['Nome completo'];
    var corpo = linhas.join('\n');
    return 'mailto:' + DESTINATARIO + '?subject=' + encodeURIComponent(assunto) + '&body=' + encodeURIComponent(corpo);
  }

  function mostrarSucesso() {
    document.querySelector('.ace-form-container').querySelectorAll('.ace-progress, #aceForm').forEach(function (el) { el.hidden = true; });
    document.getElementById('aceSuccess').hidden = false;
    document.getElementById('aceSuccess').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function mostrarErroEnvio(respostas) {
    var linhas = Object.keys(respostas).map(function (chave) { return chave + ': ' + respostas[chave]; });
    document.getElementById('aceMailtoFallback').href = montarMailtoFallback(respostas);
    document.getElementById('aceFallbackText').value = linhas.join('\n');
    document.getElementById('aceSubmitError').hidden = false;
    document.getElementById('aceSubmitError').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  document.getElementById('aceCopyFallback').addEventListener('click', function () {
    var texto = document.getElementById('aceFallbackText');
    texto.select();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto.value).then(function () {
        document.getElementById('aceCopyFallback').textContent = 'Copiado!';
        setTimeout(function () { document.getElementById('aceCopyFallback').textContent = 'Copiar respostas'; }, 2000);
      });
    } else {
      document.execCommand('copy');
    }
  });

  function enviarFormulario() {
    var respostas = montarRespostas();
    var payload = montarPayloadFormSubmit(respostas);

    nextBtn.disabled = true;
    backBtn.disabled = true;
    nextBtn.textContent = 'Enviando...';

    fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Falha HTTP ' + res.status);
        return res.json();
      })
      .then(function () {
        mostrarSucesso();
      })
      .catch(function () {
        mostrarErroEnvio(respostas);
        nextBtn.disabled = false;
        backBtn.disabled = false;
        atualizarBotoes();
      });
  }

  /* ---- Estado inicial ---- */
  mostrarEtapa(etapaAtual, false);
})();
