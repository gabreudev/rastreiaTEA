/**
 * RastreiaTEA - Conteúdo Didático e Interativo dos Módulos II, III e IV
 */

const MODULE_CONTENT_RENDERERS = {
  // ==========================================================================
  // MÓDULO II: Compreendendo o Transtorno do Espectro Autista
  // ==========================================================================

  "sub-2-1": function () {
    return `
      <div class="academic-section">
        <h3>1. Conceito e Características Centrais do TEA (DSM-5)</h3>
        <p>
          Segundo o Manual Diagnóstico e Estatístico de Transtornos Mentais (DSM-5), o Transtorno do Espectro Autista (TEA) caracteriza-se pela presença de déficits persistentes na comunicação social e na interação social em diversos contextos, associados a padrões restritos e repetitivos de comportamento, interesses ou atividades.
        </p>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:32%;">Dimensão da Comunicação e Interação Social</th>
              <th>Exemplos e Manifestações Clínicas</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Reciprocidade Socioemocional</td>
              <td>Varia de uma abordagem social anormal e dificuldade para estabelecer uma conversa normal até compartilhamento reduzido de interesses, emoções ou afeto, ou dificuldade para iniciar ou responder a interações sociais.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Comportamentos Comunicativos Não Verbais</td>
              <td>Varia da comunicação verbal e não verbal pouco integrada à anormalidade no contato visual e linguagem corporal, déficits na compreensão e uso de gestos, até ausência total de expressões faciais e comunicação não verbal.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Desenvolver, Manter e Compreender Relacionamentos</td>
              <td>Dificuldade em ajustar o comportamento a contextos sociais diversos, dificuldade em compartilhar brincadeiras imaginativas (limitações ao entender o sentido conotativo) ou em fazer amigos, até ausência de interesse por pares.</td>
            </tr>
          </tbody>
        </table>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Cuidado!</span>
          </div>
          <p>
            Nem todas estas características se fazem presentes em todos os indivíduos, além de poderem variar nos tipos e intensidades.
          </p>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Padrões Restritos e Repetitivos de Comportamento, Interesses ou Atividades</h3>
        <p>
          A gravidade do espectro é ponderada conforme os prejuízos que ocorrem na comunicação social e em padrões de comportamento restritos e repetitivos, manifestados por <strong>pelo menos dois</strong> dos seguintes exemplos (atual ou por história prévia):
        </p>

        <div class="domain-academic-list">
          <div class="domain-academic-item">
            <strong>1. Movimentos motores, uso de objetos ou fala estereotipados ou repetitivos</strong>
            <p>
              Ex.: estereotipias motoras simples, alinhar brinquedos ou girar objetos, <strong>ecolalia</strong> <em>(repetição automática ou involuntária de palavras, frases, sons ou trechos de falas emitidos por outra pessoa ou pela própria pessoa)</em> e <strong>frases idiossincráticas</strong> <em>(uso de palavras, frases, bordões ou construções de linguagem que marcam a singularidade de alguém)</em>.
            </p>
          </div>
          <div class="domain-academic-item">
            <strong>2. Insistência nas mesmas coisas e adesão inflexível a rotinas</strong>
            <p>
              Padrões ritualizados de comportamento verbal ou não verbal (ex.: sofrimento extremo diante de pequenas mudanças, dificuldades com transições, padrões rígidos de pensamento, rituais de saudação, necessidade de fazer o mesmo caminho ou ingerir os mesmos alimentos diariamente).
            </p>
          </div>
          <div class="domain-academic-item">
            <strong>3. Interesses fixos e altamente restritos</strong>
            <p>
              Anormais em intensidade ou foco (ex.: forte apego ou preocupação com objetos incomuns, interesses excessivamente circunscritos ou perseverativos).
            </p>
          </div>
          <div class="domain-academic-item">
            <strong>4. Hiper ou hiporreatividade a estímulos sensoriais</strong>
            <p>
              Ou interesse incomum por aspectos sensoriais do ambiente (ex.: indiferença aparente à dor/temperatura, reação contrária a sons ou texturas específicas, cheirar ou tocar objetos de forma excessiva, fascinação visual por luzes ou movimento).
            </p>
          </div>
        </div>

        <p style="margin-top:1.5rem;">
          Outra particularidade diz respeito à sintomatologia: esses sintomas devem estar presentes precocemente no período do desenvolvimento, podendo não se tornar plenamente manifestos até que as demandas sociais excedam as capacidades limitadas, ou serem mascarados por estratégias aprendidas mais tarde na vida. Os sintomas causam prejuízo clinicamente significativo no funcionamento social, profissional ou em outras áreas importantes no presente.
        </p>

        <div class="box-instrucional box-pratica-clinica">
          <div class="box-instrucional-header">
            ${SVG_ICONS.stethoscope(16, 'var(--brand-secondary-dark)')}
            <span>Mas atenção, profissional de saúde! (APA, 2014)</span>
          </div>
          <p>
            <em>“Considerando que os sintomas mudam com o desenvolvimento, podendo ser mascarados por mecanismos compensatórios, os critérios diagnósticos podem ser preenchidos com base em informações retrospectivas, embora a apresentação atual deva causar prejuízo significativo.”</em>
          </p>
          <p style="margin-top:0.5rem;">
            Essas perturbações não são mais bem explicadas por deficiência intelectual ou por atraso global do desenvolvimento. Quando há comorbidade entre TEA e deficiência intelectual, a comunicação social deve estar abaixo do esperado para o nível geral do desenvolvimento.
          </p>
        </div>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Atenção ao Modo Como Nos Referimos à Criança com TEA!</span>
          </div>
          <p>
            Um cuidado muito importante, especialmente quando a criança já possui diagnóstico de autismo, é a forma como nos referimos a ela. Mais do que uma questão de terminologia, a escolha das palavras expressa a maneira como enxergamos essa criança.
          </p>
          <p style="margin-top:0.5rem;">
            Por isso, é preferível dizer <strong>“criança com autismo”</strong> ao invés de “criança autista”, colocando a criança em primeiro lugar e não a definindo exclusivamente pelo diagnóstico. Afinal, antes de qualquer condição, estamos falando de uma criança com sua própria história, singularidades, potencialidades e necessidades.
          </p>
        </div>
      </div>
    `;
  },

  "sub-2-2": function () {
    return `
      <div class="academic-section">
        <h3>1. Heterogeneidade do Espectro e Níveis de Suporte</h3>
        <p>
          O Transtorno do Espectro Autista (TEA), atualmente, classifica-se em três níveis de gravidade/suporte (APA, 2014), com o reconhecimento de que a gravidade pode variar de acordo com o contexto ou oscilar com o tempo:
        </p>

        <div class="levels-cards-grid">
          <div class="level-card level-1">
            <span class="level-badge">Nível 1</span>
            <h4>“Exigindo apoio”</h4>
            <p>Requer menos apoio; sem suporte, déficits na comunicação social causam prejuízos notáveis e a inflexibilidade interfere em um ou mais contextos.</p>
          </div>
          <div class="level-card level-2">
            <span class="level-badge">Nível 2</span>
            <h4>“Exigindo apoio substancial”</h4>
            <p>Exige dedicação mais enfática; prejuízos sociais aparentes mesmo com apoio e comportamentos restritos/repetitivos óbvios ao observador casual.</p>
          </div>
          <div class="level-card level-3">
            <span class="level-badge">Nível 3</span>
            <h4>“Exigindo apoio muito substancial”</h4>
            <p>Necessita de suporte ainda maior; déficits graves na comunicação verbal e não verbal e inflexibilidade acentuada em todas as esferas.</p>
          </div>
        </div>

        <div class="diagram-scientific-card">
          <div class="diagram-scientific-header">
            <h4>Figura 1 – Níveis de Gravidade para o TEA</h4>
            <span>Fonte: APA (DSM-5), 2014</span>
          </div>
          <div class="diagram-figure-box" style="max-width:860px; margin:0 auto;">
            <img src="assets/images/niveis-gravidade-tea.png" alt="Tabela 2 - Níveis de gravidade para transtorno do espectro autista">
            <div class="diagram-caption">Especificadores descritivos para Comunicação Social e Comportamentos Restritos e Repetitivos por nível de suporte.</div>
          </div>
        </div>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Diretrizes de Classificação dos Níveis</span>
          </div>
          <p>
            • A gravidade das dificuldades de <strong>comunicação social</strong> e dos <strong>comportamentos restritos e repetitivos</strong> deve ser classificada em separado.<br>
            • As categorias descritivas de gravidade <strong>não devem ser usadas para determinar a escolha e a provisão de serviços</strong>; isso somente pode ser definido de forma individual e mediante a discussão de prioridades e metas pessoais.
          </p>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Especificadores Intelectuais e de Linguagem</h3>
        <p>
          Ao definir o quadro clínico, também são considerados especificadores fundamentais para compreender o perfil irregular de capacidades da criança:
        </p>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:32%;">Especificador Clínico</th>
              <th>Orientações e Exemplos Descritivos</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Comprometimento Intelectual Concomitante</td>
              <td>É necessário compreender o perfil intelectual, que costuma ser irregular tanto em crianças quanto em adultos com TEA, para interpretar adequadamente as características diagnósticas.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Com Comprometimento da Linguagem</td>
              <td>
                Avaliar e descrever o nível atual de funcionamento verbal (com estimativas separadas para habilidades verbais e não verbais):<br>
                • Ausência de fala inteligível (não verbal);<br>
                • Apenas palavras isoladas ou <strong>fala telegráfica</strong> <em>(comunicação abreviada que omite palavras gramaticais não essenciais, como artigos, preposições e verbos auxiliares, mantendo apenas o conteúdo principal)</em>.
              </td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Sem Comprometimento da Linguagem</td>
              <td>Pode ser descrito adicionalmente por fala em frases completas ou apresentação de fala fluente.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Linguagem Receptiva vs. Expressiva</td>
              <td>A linguagem receptiva pode mostrar-se mais atrasada do que a linguagem expressiva; por isso, no TEA essas duas habilidades devem ser avaliadas em separado.</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  },

  "sub-2-3": function () {
    const domains = [
      {
        title: "Comunicação Social (Verbal e Não Verbal)",
        items: [
          "Apresenta manifestações variadas conforme idade, nível intelectual, capacidade linguística, história de tratamento e apoio atual.",
          "Varia desde ausência total de fala, atrasos na linguagem, compreensão reduzida e fala em eco até linguagem explicitamente literal ou afetada.",
          "Mesmo quando habilidades formais (vocabulário, gramática) estão intactas, o uso da linguagem para comunicação social recíproca está prejudicado."
        ]
      },
      {
        title: "Reciprocidade Socioemocional",
        items: [
          "Consiste na capacidade de envolvimento com outros e compartilhamento de ideias e sentimentos.",
          "Em crianças menores, evidencia-se por pouca ou nenhuma capacidade de iniciar interações sociais, compartilhar emoções e imitação reduzida ou inexistente.",
          "Quando há linguagem, costuma ser unilateral, usada mais para solicitar ou rotular do que para comentar, compartilhar sentimentos ou conversar."
        ]
      },
      {
        title: "Comunicação Não Verbal",
        items: [
          "Uso reduzido, ausente ou atípico de contato visual (considerando normas culturais), gestos, expressões faciais, orientação corporal ou entonação.",
          "Aspecto precoce marcante: atenção compartilhada prejudicada — falta do gesto de apontar, mostrar ou trazer objetos para compartilhar interesse, ou dificuldade em seguir o apontar/olhar de outros.",
          "Podem aprender alguns gestos funcionais, mas o repertório é reduzido e falta espontaneidade expressiva."
        ]
      },
      {
        title: "Relações e Jogo Imaginativo",
        items: [
          "Devem ser analisados ponderando idade, gênero e cultura. Pode haver interesse social ausente, reduzido ou atípico (rejeição, passividade ou abordagens inadequadas).",
          "Em crianças pequenas, falta jogo social e imaginação compartilhados (ex.: brincar de fingir de forma flexível, como simular ligação) e há insistência em regras fixas.",
          "Mais velhos podem ter dificuldade em adequar o comportamento ao contexto ou compreender ironias/mentirinhas, apresentando amizades unilaterais ou preferência por atividades solitárias."
        ]
      },
      {
        title: "Padrões Restritos, Repetitivos e Sensoriais",
        items: [
          "Estereotipias motoras simples (abanar mãos, estalar dedos), uso repetitivo de objetos (girar moedas, enfileirar objetos) e fala repetitiva (ecolalia imediata ou tardia, uso de 'tu' para si mesmo, alteração de prosódia).",
          "Adesão excessiva a rotinas e resistência a pequenas mudanças (ex.: troca de embalagem de alimento) ou rituais verbais/não verbais (percorrer um perímetro).",
          "Interesses altamente limitados e fixos (apego intenso a panela, aspirador de pó), hiper/hiporreatividade sensorial (sons, texturas, cheirar/tocar em excesso, indiferença à dor/frio/calor) e seletividade alimentar extrema."
        ]
      }
    ];

    return `
      <div class="academic-section">
        <h3>1. Critérios Diagnósticos e Sinais Precoces de Suspeição</h3>
        <p>
          Segundo o DSM-5 (2014), as características essenciais do TEA correspondem ao prejuízo persistente na comunicação social recíproca e interação social (<strong>Critério A</strong>) e aos padrões restritos e repetitivos de comportamento, interesses ou atividades (<strong>Critério B</strong>), presentes desde o início da infância e limitando o funcionamento diário (<strong>Critérios C e D</strong>). Os prejuízos do Critério A são <strong>pervasivos e sustentados</strong> (não esporádicos nem restritos a um único local), exigindo múltiplas fontes de informação (observação clínica, história do cuidador e autorrelato).
        </p>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Destaque: O Que o Termo Espectro Engloba Atualmente</span>
          </div>
          <p>
            Atualmente, o Transtorno do Espectro Autista engloba transtornos antes chamados de: <strong>autismo infantil precoce, autismo infantil, autismo de Kanner, autismo de alto funcionamento, autismo atípico, transtorno global do desenvolvimento sem outra especificação, transtorno desintegrativo da infância e transtorno de Asperger</strong>.
          </p>
        </div>

        <!-- Explorador em Abas dos Domínios -->
        <div class="milestone-browser-card">
          <h4 style="font-size:1.1rem; font-weight:700; color:var(--brand-primary-dark); margin-bottom:0.5rem;">
            Detalhamento Clínico dos Sinais de Suspeição
          </h4>
          <p style="font-size:0.85rem; color:var(--gray-600); margin-bottom:1rem;">
            Selecione cada domínio para revisar os pontos que merecem atenção direcionada na consulta:
          </p>
          <div class="age-tabs-container" id="tea-domain-tabs">
            ${domains.map((d, idx) => `
              <button type="button" class="age-tab-btn ${idx === 0 ? 'active' : ''}" onclick="courseUI.selectTeaDomainTab(${idx})">
                ${d.title}
              </button>
            `).join('')}
          </div>
          <div id="tea-domain-panel">
            ${domains.map((d, idx) => `
              <div class="tea-domain-pane" data-pane="${idx}" style="display:${idx === 0 ? 'block' : 'none'};">
                <div class="milestone-column">
                  <h5>${d.title}</h5>
                  <ul>
                    ${d.items.map(it => `<li>${it}</li>`).join('')}
                  </ul>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="box-instrucional box-pratica-clinica">
          <div class="box-instrucional-header">
            ${SVG_ICONS.stethoscope(16, 'var(--brand-secondary-dark)')}
            <span>Cuidado, Profissional de Saúde da APS!</span>
          </div>
          <p>
            Na Atenção Primária à Saúde fica sob responsabilidade profissional a aplicação dos instrumentos padronizados de triagem (que serão estudados no Módulo III), que darão subsídios para o especialista fechar o diagnóstico. Além disso, os critérios podem ser satisfeitos quando padrões repetitivos estiveram claramente presentes na infância ou no passado, mesmo que não estejam mais evidentes — registre tudo para avaliação do especialista.
          </p>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Sinais Menos Comuns, Sinais de Alerta e Agravantes de Crise</h3>
        <p>
          Além dos critérios nucleares, alguns sinais menos comuns também auxiliam na investigação clínica:
        </p>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:32%;">Sinal / Manifestação</th>
              <th>Observação Clínica</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Perfil Irregular e Linguagem</td>
              <td>Mesmo indivíduos com inteligência média ou alta apresentam perfil irregular de capacidades, com grande discrepância entre habilidades funcionais adaptativas e intelectuais.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Déficits Motores</td>
              <td>Marcha atípica, falta de coordenação e sinais motores anormais (ex.: <strong>caminhar na ponta dos pés</strong>).</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Autolesão e Comportamentos Disruptivos</td>
              <td>Autolesão (bater a cabeça, morder o punho) e comportamentos desafiadores são mais comuns em crianças e adolescentes com TEA do que em outros transtornos.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Risco de Catatonia (Adolescência)</td>
              <td>Deterioração acentuada de sintomas motores com <strong>mutismo</strong>, posturas atípicas, trejeitos faciais e <strong>flexibilidade cérea</strong> (permanecer longos períodos em uma única posição, mesmo incômoda).</td>
            </tr>
          </tbody>
        </table>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Recapitulando Possíveis Sinais de Alerta para o Autismo</span>
          </div>
          <p>
            • Ausência de contato visual ou expressões faciais;<br>
            • Não responder ao nome até os 12 meses;<br>
            • Atraso na fala ou regressão de habilidades já adquiridas;<br>
            • Pouco ou nenhum interesse por interações sociais;<br>
            • Comportamentos repetitivos (como balançar o corpo ou alinhar objetos);<br>
            • Resistência a mudanças na rotina;<br>
            • Hiper ou hipossensibilidade a sons, luzes e texturas.<br><br>
            <strong>Nota:</strong> Esses sinais não garantem o diagnóstico de TEA, mas indicam a necessidade de avaliação multiprofissional.
          </p>
        </div>

        <div class="box-instrucional box-pratica-clinica">
          <div class="box-instrucional-header">
            ${SVG_ICONS.stethoscope(16, 'var(--brand-secondary-dark)')}
            <span>Profissional de Saúde, Fique Atento à Crise!</span>
          </div>
          <p>
            Os principais fatores agravantes das crises são: <strong>(1) sobrecarga de tarefas</strong>, <strong>(2) mudanças inesperadas na rotina</strong> e <strong>(3) superestimulação sensorial</strong>. Por isso, respeite a individualidade da pessoa com TEA e evite atendimentos em ambientes com excesso de estímulos.
          </p>
          <p style="margin-top:0.5rem;">
            Referência oficial: <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/a/autismo" target="_blank" rel="noopener" style="color:var(--brand-primary); font-weight:600; display:inline-flex; align-items:center; gap:0.25rem;">Ministério da Saúde — Transtorno do Espectro Autista ${SVG_ICONS.externalLink(12)}</a>
          </p>
        </div>
      </div>
    `;
  },

  "sub-2-4": function () {
    return `
      <div class="academic-section">
        <h3>1. Atenção ao Excesso de Telas na Fase Infantil</h3>
        <p>
          Durante as consultas de rastreio do TEA, é indispensável investigar a relação da criança com as telas: em quais momentos são usadas, se há supervisão de um adulto, quais tipos de conteúdos assiste e quais dispositivos utiliza (celulares, computadores ou televisões). O uso descompensado de telas pode provocar comportamentos sugestivos de TEA em crianças que, na verdade, não fazem parte do espectro — exigindo orientação assertiva aos pais.
        </p>

        <div class="comparison-two-col">
          <div class="comparison-col-card">
            <div class="comparison-col-head aap">
              <span>Academia Americana de Pediatria (AAP)</span>
              <small>Ênfase na qualidade das interações digitais e hábitos saudáveis</small>
            </div>
            <ul>
              <li><strong>Até 18 meses:</strong> restrito a videochamadas com a presença de um adulto (ex.: familiar viajando).</li>
              <li><strong>18 a 24 meses:</strong> limitado a programas educativos acompanhado de um responsável.</li>
              <li><strong>2 a 5 anos:</strong> limitar atividades não educativas a cerca de 1h/dia na semana e 3h nos fins de semana.</li>
              <li><strong>A partir de 6 anos:</strong> incentivar hábitos saudáveis e limitar atividades em telas.</li>
              <li>Desligar todas as telas durante refeições em família e passeios.</li>
              <li>Utilizar controles parentais e evitar usar telas como “chupetas”, babás eletrônicas ou para conter birras.</li>
              <li>Desligar e retirar telas dos quartos de 30 a 60 minutos antes de dormir.</li>
            </ul>
          </div>

          <div class="comparison-col-card">
            <div class="comparison-col-head sbp">
              <span>Sociedade Brasileira de Pediatria (SBP)</span>
              <small>Limites de tempo por faixa etária e supervisão obrigatória</small>
            </div>
            <ul>
              <li><strong>Menores de 2 anos:</strong> nenhum contato com telas ou videogames, nem de forma passiva (exceto videochamadas com familiares).</li>
              <li><strong>2 a 5 anos:</strong> máximo de 1 hora por dia, sempre com supervisão de um adulto.</li>
              <li><strong>6 a 10 anos:</strong> entre 1 e 2 horas por dia, com supervisão.</li>
              <li><strong>11 a 18 anos:</strong> entre 2 e 3 horas por dia, com supervisão e sem “virar a noite” jogando.</li>
              <li>Evitar telas durante as refeições (alinhado ao Guia Alimentar para a População Brasileira — GAPB).</li>
              <li>Desconectar aparelhos 1 a 2 horas antes de dormir para proteger o sono.</li>
              <li>Não substituir sono, atividades físicas, convívio social e o brincar livre.</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Principais Problemas Clínicos Alertados pela SBP e Classificação Indicativa</h3>
        <p>
          A Sociedade Brasileira de Pediatria alerta os profissionais e familiares sobre os riscos clínicos do uso excessivo e sem supervisão das mídias digitais na infância e adolescência:
        </p>

        <div class="clinical-risks-grid">
          <div class="risk-chip-card">
            <strong>Saúde Mental e Sono</strong>
            <ul>
              <li>Dependência digital e uso problemático de mídias interativas;</li>
              <li>Irritabilidade, ansiedade e depressão;</li>
              <li>Transtornos do déficit de atenção e hiperatividade;</li>
              <li>Transtornos do sono;</li>
              <li>Transtornos da imagem corporal e da autoestima;</li>
              <li>Comportamentos autolesivos, indução e riscos de suicídio.</li>
            </ul>
          </div>
          <div class="risk-chip-card">
            <strong>Saúde Física e Nutricional</strong>
            <ul>
              <li>Transtornos alimentares: sobrepeso/obesidade e anorexia/bulimia;</li>
              <li>Sedentarismo e falta de prática de exercícios;</li>
              <li>Problemas visuais, miopia e síndrome visual do computador;</li>
              <li>Problemas auditivos e Perda Auditiva Induzida pelo Ruído (PAIR);</li>
              <li>Transtornos posturais e músculo-esqueléticos.</li>
            </ul>
          </div>
          <div class="risk-chip-card">
            <strong>Segurança e Exposição Digital</strong>
            <ul>
              <li>Bullying e cyberbullying;</li>
              <li>Riscos da sexualidade, nudez, sexting, sextorsão, abuso sexual e estupro virtual;</li>
              <li>Aumento da violência, abusos e fatalidades;</li>
              <li>Uso de nicotina, vaping, bebidas alcoólicas, maconha, anabolizantes e outras drogas.</li>
            </ul>
          </div>
        </div>

        <div class="box-instrucional box-saiba-mais" style="margin-top:1.5rem;">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Classificação Indicativa (Ministério da Justiça e Cidadania)</span>
          </div>
          <p>
            No Brasil, a ferramenta de Classificação Indicativa orienta pais sobre games, filmes e vídeos recomendados por faixa etária: <strong>Livre</strong> (adequada em qualquer horário) ou inadequados para menores de <strong>10, 12, 14, 16 e 18 anos</strong>.
          </p>
        </div>

        <h4 style="font-size:1.15rem; font-weight:700; color:var(--brand-primary-dark); margin:2rem 0 1rem 0;">
          Links Oficiais e Manuais Complementares do Módulo II
        </h4>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:38%;">Material / Instituição</th>
              <th>Acesso Direto</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700;">AAP — Screen Time Guidelines</td>
              <td><a href="https://www.aap.org/en/patient-care/media-and-children/center-of-excellence-on-social-media-and-youth-mental-health/qa-portal/qa-portal-library/qa-portal-library-questions/screen-time-guidelines/" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">aap.org/screen-time-guidelines ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">AACAP — Children and Watching TV</td>
              <td><a href="https://www.aacap.org/AACAP/Families_and_Youth/Facts_for_Families/FFF-Guide/Children-And-Watching-TV-054.aspx" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">aacap.org/Children-And-Watching-TV ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">SBP — Saúde na Era Digital</td>
              <td><a href="https://www.sbp.com.br/sbp-atualiza-recomendacoes-sobre-saude-de-criancas-e-adolescentes-na-era-digital/" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">sbp.com.br/era-digital ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">SBP — Crianças no Celular (Tempo Ideal)</td>
              <td><a href="https://www.sbp.com.br/criancas-no-celular-saiba-o-tempo-ideal-para-cada-idade/" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">sbp.com.br/criancas-no-celular ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">Manual Complementar: DSM-5 (PDF)</td>
              <td><a href="https://membros.analysispsicologia.com.br/wp-content/uploads/2024/06/DSM-V.pdf" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">DSM-5 (APA) — PDF ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
            <tr>
              <td style="font-weight:700;">Manual Complementar: Linha de Cuidado TEA (MS)</td>
              <td><a href="https://tecendooamanha.unb.br/wp-content/uploads/2025/09/linha_cuidado_pessoas_tea.pdf" target="_blank" rel="noopener" style="color:var(--brand-primary); display:inline-flex; align-items:center; gap:0.25rem;">Linha de Cuidado para Pessoas com TEA (PDF) ${SVG_ICONS.externalLink(12)}</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO III: Rastreamento e Triagem na Atenção Primária à Saúde do TEA
  // ==========================================================================

  "sub-3-1": function () {
    return `
      <div class="academic-section">
        <h3>1. Papel da Atenção Primária à Saúde na Identificação Precoce do TEA</h3>
        <p>
          A Atenção Primária à Saúde (APS) é a porta de entrada principal nos serviços ofertados pelo Sistema Único de Saúde (SUS), com acesso pelas Unidades Básicas de Saúde (UBS) e responsabilidade de ordenar o cuidado na Rede de Atenção à Saúde (RAS).
        </p>

        <div class="domain-academic-list" style="margin-bottom:1.5rem;">
          <div class="domain-academic-item">
            <strong>4 Atribuições Centrais da APS na Suspeita de TEA</strong>
            <p>1. Coordenar o cuidado na RAS; 2. Identificar sinais precoces de TEA; 3. Realizar intervenções precoces; 4. Encaminhar o usuário para os serviços especializados quando necessário.</p>
          </div>
          <div class="domain-academic-item">
            <strong>Princípios para Acesso Oportuno e Não Fragmentado</strong>
            <p>
              • O cuidado deve iniciar com base em sinais clínicos e necessidades observadas, <strong>sem exigir diagnóstico fechado</strong>;<br>
              • As famílias devem ser envolvidas ativamente, recebendo orientações e suporte emocional;<br>
              • A articulação com dispositivos de reabilitação no território deve ser fortalecida para ampliar o suporte multiprofissional.
            </p>
          </div>
        </div>

        <p>
          Médicos, enfermeiros e equipes multiprofissionais exercem papel primordial durante as consultas de puericultura, unindo o <strong>olhar clínico sensível</strong>, a <strong>escuta qualificada</strong> e o uso complementar de instrumentos padronizados. Aproveite cada ida da criança à UBS para preencher a Caderneta da Criança, avaliar o estado nutricional, conferir o calendário vacinal e registrar os Marcos do Desenvolvimento.
        </p>

        <div class="action-callout-card" style="margin:1.5rem 0; flex-wrap:wrap; gap:1rem;">
          <div>
            <span style="font-size:0.8rem; color:var(--gray-600); display:block;">Caderneta da Criança — Passaporte da Cidadania (7ª Edição / MS)</span>
            <strong style="color:var(--brand-primary); font-size:0.98rem;">Acesse os documentos oficiais para uso na UBS</strong>
          </div>
          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <a href="https://bvsms.saude.gov.br/bvs/publicacoes/caderneta_crianca_menino_passaporte_cidadania_7ed.pdf" target="_blank" rel="noopener" class="btn-action btn-action-primary" style="text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem;">
              <span>Caderneta do Menino</span> ${SVG_ICONS.externalLink(12)}
            </a>
            <a href="https://bvsms.saude.gov.br/bvs/publicacoes/caderneta_crianca_menina_passaporte_cidadania_7ed.pdf" target="_blank" rel="noopener" class="btn-action btn-action-secondary" style="text-decoration:none; display:inline-flex; align-items:center; gap:0.4rem;">
              <span>Caderneta da Menina</span> ${SVG_ICONS.externalLink(12)}
            </a>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Fluxo de Vigilância Longitudinal e Puericultura</h3>
        <p>
          A puericultura é uma das principais tecnologias clínicas de prevenção na infância por acompanhar uma fase de elevada plasticidade biológica. Ela não deve consistir apenas em repetir medidas isoladas em formulários, mas incorporar um modelo de <strong>vigilância longitudinal</strong> capaz de reconhecer padrões ao longo do tempo, relacionar pequenas mudanças entre domínios e definir prioridades conforme as demandas de cada criança.
        </p>

        <h4 style="font-size:1.05rem; font-weight:700; color:var(--brand-primary-dark); margin:1.25rem 0 0.75rem 0;">
          Faixas Etárias de Avaliação dos Marcos do Desenvolvimento Infantil (MDI) até os 10 Anos
        </h4>

        <div class="mdi-ages-strip">
          <div class="mdi-age-pill"><span>1</span> Nascimento aos 6 meses</div>
          <div class="mdi-age-pill"><span>2</span> 6 meses a 1 ano e meio</div>
          <div class="mdi-age-pill"><span>3</span> 1 ano e meio a 3 anos e meio</div>
          <div class="mdi-age-pill"><span>4</span> 3 anos e meio a 5 anos</div>
          <div class="mdi-age-pill"><span>5</span> 5 aos 6 anos</div>
          <div class="mdi-age-pill"><span>6</span> 6 aos 10 anos</div>
        </div>

        <p style="margin-top:1rem;">
          Os resultados dos MDI devem ser associados à avaliação do aprendizado escolar, socialização com outras crianças, linguagem e comportamento. Identificada a ausência de algum marco, <strong>estratégias de estimulação devem ser iniciadas imediatamente pela equipe da APS</strong>, independentemente de confirmação diagnóstica posterior.
        </p>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Importante!</span>
          </div>
          <p>
            • Até o momento, <strong>não são conhecidos exames laboratoriais ou marcadores biológicos</strong> para identificação do TEA.<br>
            • O diagnóstico é feito a partir de <strong>avaliação multiprofissional</strong>, relato dos pais/cuidadores e outras referências, como a creche/escola.<br>
            • Oriente os pais, nas consultas de puericultura, a observar os marcos do desenvolvimento e promover um ambiente estimulador.
          </p>
        </div>
      </div>
    `;
  },

  "sub-3-2": function () {
    return `
      <div class="academic-section">
        <h3>1. Indicação e Aplicação do M-CHAT-R/F (16 a 30 meses)</h3>
        <p>
          O <em>Checklist Modificado para Autismo em Crianças Pequenas: versão revisada e consulta de seguimento</em> (<strong>M-CHAT-R/F</strong>) é o padrão-ouro de triagem para o TEA. Todos os profissionais da APS podem aplicá-lo para levantar hipótese e subsidiar o encaminhamento ao especialista (<strong>neuropediatra ou psiquiatra infantil</strong>, responsáveis por fechar o diagnóstico).
        </p>
        <p>
          <strong>Se a criança tem idade entre 16 e 30 meses, não hesite em aplicar!</strong> Explique aos pais que se trata de recomendação preventiva do Ministério da Saúde para todas as crianças dessa faixa etária, permitindo iniciar estímulos em tempo oportuno e aproveitar a neuroplasticidade.
        </p>

        <div class="action-callout-card" style="margin:1.5rem 0;">
          <div>
            <span style="font-size:0.8rem; color:var(--gray-600); display:block;">Conceito Fundamental</span>
            <strong style="color:var(--brand-primary); font-size:1rem;">O que é Neuroplasticidade e por que ela importa nessa idade?</strong>
          </div>
          <button type="button" class="btn-action btn-action-primary" onclick="courseUI.openNeuroplasticityDialog()" style="display:inline-flex; align-items:center; gap:0.45rem;">
            ${SVG_ICONS.info(15)}
            <span>Abrir Explicação sobre Neuroplasticidade</span>
          </button>
        </div>

        <div class="diagram-scientific-card">
          <div class="diagram-scientific-header">
            <h4>Instrumento M-CHAT-R™ (20 Questões de Sim ou Não)</h4>
            <span>© 2009 Robins, Fein, & Barton. Tradução: Losapio, Siquara, Lampreia, Lázaro, & Pondé</span>
          </div>
          <div class="diagram-figure-box" style="max-width:720px; margin:0 auto;">
            <img src="assets/images/m-chat-r-tabela.png" alt="Tabela das 20 questões do M-CHAT-R">
            <div class="diagram-caption">O M-CHAT-R maximiza a sensibilidade; por isso existem falsos positivos e recomenda-se a consulta de seguimento (M-CHAT-R/F). Crianças com pontuação positiva não diagnosticadas com TEA ainda têm alto risco para outros transtornos/atrasos e devem ser reavaliadas.</div>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Regra de Cálculo e Classificação de Risco</h3>
        <p>
          No Prontuário Eletrônico do SUS (e-SUS APS), quando a criança está na faixa etária de aplicação, o cálculo é automático. Caso esteja aplicando fora do prontuário, utilize a regra oficial:
        </p>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Regra de Pontuação Manual do M-CHAT-R</span>
          </div>
          <p>
            Para todos os itens, a resposta <strong>“NÃO” indica risco de TEA (1 ponto)</strong> — <strong>EXCETO para os itens 2, 5 e 12</strong>, nos quais a resposta <strong>“SIM” indica risco de TEA (1 ponto)</strong>.
          </p>
        </div>

        <div class="levels-cards-grid">
          <div class="level-card level-1">
            <span class="level-badge">0 a 2 pontos</span>
            <h4>Baixo Risco</h4>
            <p>Se a criança tiver menos de 24 meses, reavaliar após o segundo aniversário. Nenhuma outra avaliação é requerida, salvo se a evolução clínica indicar risco.</p>
          </div>
          <div class="level-card level-2">
            <span class="level-badge">3 a 7 pontos</span>
            <h4>Risco Médio</h4>
            <p>Aplicar a <strong>consulta de seguimento (M-CHAT-R/F)</strong> sobre os itens de risco. Se o escore permanecer <strong>&ge; 2</strong>, triagem positiva (encaminhar). Se <strong>0–1</strong>, negativa (reavaliar nas próximas visitas).</p>
          </div>
          <div class="level-card level-3">
            <span class="level-badge">8 a 20 pontos</span>
            <h4>Risco Elevado</h4>
            <p>Não é necessário fazer consulta de seguimento: a criança deve ser encaminhada <strong>imediatamente</strong> para avaliação diagnóstica e intervenção precoce.</p>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>3. Simulador Prático do M-CHAT-R (Treino de Pontuação)</h3>
        <p>
          Experimente responder aos 20 itens abaixo simulando um atendimento na UBS para visualizar em tempo real o cálculo automático (incluindo os itens reversos 2, 5 e 12) e a conduta clínica recomendada:
        </p>

        <div class="mchat-simulator-card" id="mchat-simulator">
          <div class="mchat-sim-toolbar">
            <div>
              <strong>Calculadora Interativa M-CHAT-R</strong>
              <span id="mchat-sim-progress" style="display:block; font-size:0.78rem; color:var(--gray-500);">0 de 20 itens respondidos</span>
            </div>
            <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
              <button type="button" class="btn-action btn-action-secondary" onclick="courseUI.fillMchatExample('medium')" style="font-size:0.78rem; padding:0.4rem 0.75rem;">
                Simular Caso (Risco Médio)
              </button>
              <button type="button" class="btn-action btn-action-secondary" onclick="courseUI.resetMchatSimulator()" style="font-size:0.78rem; padding:0.4rem 0.75rem;">
                Limpar Simulador
              </button>
            </div>
          </div>

          <div class="mchat-items-list">
            ${COURSE_DATA.mchatItems.map(item => `
              <div class="mchat-item-row" id="mchat-row-${item.num}">
                <div class="mchat-item-num">${item.num}</div>
                <div class="mchat-item-text">
                  ${item.text}
                  ${item.reverse ? `<span class="mchat-reverse-tag">Item reverso: "Sim" pontua risco</span>` : ''}
                </div>
                <div class="mchat-item-actions">
                  <button type="button" class="mchat-choice-btn" data-num="${item.num}" data-val="S" onclick="courseUI.selectMchatAnswer(${item.num}, 'S')">Sim</button>
                  <button type="button" class="mchat-choice-btn" data-num="${item.num}" data-val="N" onclick="courseUI.selectMchatAnswer(${item.num}, 'N')">Não</button>
                </div>
              </div>
            `).join('')}
          </div>

          <div class="mchat-result-box" id="mchat-result-box">
            <div style="font-size:0.88rem; color:var(--gray-600);">
              Responda aos itens acima (ou clique em <strong>Simular Caso</strong>) para calcular a pontuação total e a conduta na APS.
            </div>
          </div>
        </div>
      </div>
    `;
  },

  "sub-3-3": function () {
    return `
      <div class="academic-section">
        <h3>1. Limitações do Instrumento M-CHAT-R/F</h3>
        <p>
          Embora o M-CHAT-R/F seja traduzido, validado em diversos países e adotado como padrão-ouro pela boa sensibilidade, o profissional da APS deve conhecer suas limitações:
        </p>

        <div class="domain-academic-list">
          <div class="domain-academic-item">
            <strong>1. Baseado em Relatos Subjetivos dos Pais</strong>
            <p>Não acrescenta observações clínicas diretas do médico/profissional avaliador. Durante a aplicação, o profissional precisa ser perspicaz para garantir que o responsável compreenda a pergunta e responda com máxima fidedignidade.</p>
          </div>
          <div class="domain-academic-item">
            <strong>2. Faixa Etária Restrita (16 a 30 meses)</strong>
            <p>A validade desse questionário restringe-se a crianças de 16 a 30 meses, limitando sua utilização fora dessa janela etária.</p>
          </div>
          <div class="domain-academic-item">
            <strong>3. Dependência da Experiência Profissional</strong>
            <p>Por envolver interpretações subjetivas dos cuidadores, o desempenho pode apresentar variabilidade conforme a condução e experiência do profissional de saúde.</p>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Outros Instrumentos de Apoio ao Rastreamento</h3>
        <p>
          O cuidado à pessoa com TEA abrange todo o ciclo de vida, e a identificação pode ocorrer em qualquer etapa do desenvolvimento. Durante a anamnese, associe instrumentos validados aos relatos de familiares, professores e colegas. Lembre-se: muitos instrumentos exigem treinamento específico ou têm uso restrito a determinadas categorias profissionais, e nenhum escore isolado fornece diagnóstico — apenas um especialista (psiquiatra ou psicólogo infantil, neurologista pediátrico ou pediatra do desenvolvimento) fecha o diagnóstico oficial.
        </p>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:32%;">Instrumento</th>
              <th>Características e Indicação</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">ASQ<br><small>Questionário de Idades e Estágios</small></td>
              <td>Ferramenta geral de triagem do desenvolvimento que analisa dificuldades em idades específicas.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">STAT<br><small>Ferramenta de Triagem para Autismo em Bebês</small></td>
              <td>Voltada a prestadores de serviços comunitários que atuam com crianças pequenas e possuem conhecimento em autismo. Compreende 12 itens (~20 minutos) avaliando imitação, brincadeira, solicitação e direcionamento da atenção.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">SCQ<br><small>Questionário de Comunicação Social</small></td>
              <td>Consiste em 40 perguntas de Sim ou Não respondidas pelo cuidador; usada para rastrear TEA entre <strong>4 e 40 anos de idade</strong>.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">PEDS<br><small>Avaliação do Desenvolvimento pelos Pais</small></td>
              <td>Entrevista com os pais para avaliar o desenvolvimento geral (habilidades motoras, linguagem, autonomia, entre outras) a fim de identificar possíveis atrasos.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="academic-section">
        <h3>3. Referências Bibliográficas do Módulo III</h3>
        <div class="references-list-box">
          <p>ABARCA, D. V. C. Puericultura baseada em vigilância longitudinal: integração de crescimento, desenvolvimento e determinantes ambientais na identificação precoce de vulnerabilidades infantis. <em>Revista Tópicos</em>, 2026. <a href="https://doi.org.10.70773/revistatopicos/791395355" target="_blank" rel="noopener">DOI</a></p>
          <p>AMARAL, E. A. M. et al. A importância da atenção primária à saúde na linha de cuidado do Transtorno do Espectro Autista: um olhar os discentes de fonoaudiologia. <em>Caderno Pedagógico</em>, v. 22, n. 8, e17485, 2025. <a href="https://doi.org/10.54033/cadpedv22n8-240" target="_blank" rel="noopener">DOI</a></p>
          <p>BRASIL. Ministério da Saúde. <em>Linha de Cuidado para Pessoas com Transtorno do Espectro Autista – TEA</em>. Brasília: Ministério da Saúde, 2025. <a href="https://tecendooamanha.unb.br/wp-content/uploads/2025/09/linha_cuidado_pessoas_tea.pdf" target="_blank" rel="noopener">PDF</a></p>
          <p>LOSAPIO, M. F. et al. Translation into Brazilian Portuguese and validation of the M-CHAT-R/F scale for early screening of autism spectrum disorder. <em>Rev Paul Pediatr.</em>, v. 41, p. e2021262, 2023. <a href="https://doi.org/10.1590/1984-0462/2023/41/2021262" target="_blank" rel="noopener">DOI</a></p>
          <p>LUCENA, T. R. Q. et al. Importância do Rastreio Precoce do Transtorno do Espectro Autista na Atenção Primária à Saúde: Uma Revisão Integrativa. <em>BJIHS</em>, v. 8, n. 3, p. 213–227, 2026. <a href="https://doi.org/10.36557/2674-8169.2026v8n3p213-227" target="_blank" rel="noopener">DOI</a></p>
          <p>OKOYE, C. et al. Early Diagnosis of Autism Spectrum Disorder: A Review and Analysis of the Risks and Benefits. <em>Cureus</em>, v. 15, n. 8, p. e43226, 2023. <a href="https://pubmed.ncbi.nlm.nih.gov/37692637/" target="_blank" rel="noopener">PubMed</a></p>
          <p>PENHUNE, V. B. Sensitive periods in human development: evidence from musical training. <em>Cortex</em>, v. 47, n. 9, p. 1126-37, 2011. <a href="https://doi.org.10.1016/j.cortex.2011.05.010" target="_blank" rel="noopener">DOI</a></p>
          <p>POP-JORDANOVA, N.; ZORCEC, T. Does the M-Chat-R Give Important Information for the Diagnosis of the Autism Spectrum Disorder? <em>Pril</em>, v. 42, n. 1, p. 67-75, 2021. <a href="https://doi.org.10.2478/prilozi-2021-0005" target="_blank" rel="noopener">DOI</a></p>
          <p>TEIXEIRA, A. L. et al. Diagnóstico de Autismo na Primeira Infância: Revisão Integrativa sobre Métodos de Detecção Precoce. <em>RECIMA21</em>, v. 7, n. 6, p. e768289, 2026. <a href="https://doi.org/10.47820/recima21.v7i6.8289" target="_blank" rel="noopener">DOI</a></p>
          <p>TSANG, L. P. et al. Autism spectrum disorder: early identification and management in primary care. <em>Singapore Medical Journal</em>, v. 60, n. 7, p. 324-328, jul. 2019. <a href="https://doi.org.10.11622/smedj.2019070" target="_blank" rel="noopener">DOI</a></p>
        </div>
      </div>
    `;
  },

  // ==========================================================================
  // MÓDULO IV: Avaliação Clínica Inicial (Caso José Pedro)
  // ==========================================================================

  "sub-4-1": function () {
    return `
      <div class="academic-section">
        <h3>1. Caso Clínico: Dona Ana e José Pedro na UBS Vale do Amanhecer</h3>
        <p>
          Analise atentamente o caso clínico realístico abaixo para refletir sobre quais condutas e orientações garantem um atendimento humanizado e resolutivo na Atenção Primária à Saúde:
        </p>

        <div class="clinical-case-box">
          <div class="clinical-case-header">
            <span class="case-badge">Caso Clínico — 18 Meses</span>
            <h4>José Pedro na UBS Vale do Amanhecer</h4>
          </div>
          <div class="clinical-case-body">
            <p style="font-size:0.95rem; line-height:1.7;">
              “Dona Ana comparece à Unidade Básica de Saúde (UBS) Vale do Amanhecer, às 7h, acompanhada de seu filho, <strong>José Pedro, de 1 ano e 6 meses</strong>, para uma consulta de puericultura agendada para as 7h30, horário de início do funcionamento da unidade. O atendimento ocorre por ordem de chegada.
            </p>
            <p style="font-size:0.95rem; line-height:1.7;">
              Enquanto aguardavam na recepção, as técnicas de enfermagem observaram que a criança apresentou intensa agitação diante da movimentação e dos estímulos do ambiente. Caminhava repetidamente de um lado para o outro, <strong>na ponta dos pés</strong>, e <strong>pressionava as mãos contra as orelhas</strong>.
            </p>
            <p style="font-size:0.95rem; line-height:1.7;">
              Durante a triagem, demonstrou resistência ao contato físico necessário para a aferição do peso e do comprimento, além de <strong>não estabelecer contato visual</strong> com as profissionais. A mãe relatou que a criança geralmente interage pouco com outras pessoas e prefere permanecer isolada. Essas observações foram comunicadas à enfermeira responsável.
            </p>
            <p style="font-size:0.95rem; line-height:1.7;">
              Ao ser chamada para a consulta, José Pedro também apresentou resistência para entrar no consultório. Durante a investigação dos marcos do desenvolvimento, a mãe relatou que ele <strong>ainda não pronunciava palavras</strong>, utilizando gestos de apontar para expressar seus desejos. Informou, ainda, que não demonstrava interesse em brincadeiras com bola, preferindo brincar com carrinhos, que costumava <strong>enfileirar e organizar por cores</strong>. Também não aceitava a participação do irmão nas brincadeiras.
            </p>
            <p style="font-size:0.95rem; line-height:1.7; margin-bottom:0;">
              Além das preocupações com o desenvolvimento, Dona Ana relatou mudanças no comportamento alimentar: após o desmame, passou a apresentar <strong>importante restrição alimentar</strong>, recusando arroz, feijão e carne e aceitando praticamente apenas mamadeira com leite de vaca e Mucilon de arroz, rejeitando outras versões. A mãe também percebeu redução do apetite e aparente perda de peso.”
            </p>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Anamnese Direcionada ao Neurodesenvolvimento e Ambiência</h3>
        <p>
          O caso evidencia que o trabalho em equipe e a anamnese começam na recepção, antes mesmo de entrar no consultório. A comunicação das técnicas de enfermagem para a enfermeira foi exemplar, assim como a avaliação nutricional e dos marcos do desenvolvimento — lembrando sempre de registrar tanto na <strong>Caderneta da Criança física</strong> quanto no <strong>prontuário eletrônico</strong>.
        </p>

        <div class="tips-grid-2x2">
          <div class="tip-card">
            <span class="tip-badge">Dica 1 — Agenda</span>
            <strong>Respeitar Horário Agendado</strong>
            <p>Nos dias de puericultura, trabalhe com horário agendado e respeite-o. Evitar longas esperas e aglomerações reduz a chance de desregulação sensorial na recepção.</p>
          </div>
          <div class="tip-card">
            <span class="tip-badge">Dica 2 — Previsibilidade</span>
            <strong>Preparar a Criança Previamente</strong>
            <p>Oriente os pais a anteciparem a consulta para a criança (dia, horário, local, quem irá atendê-la e o que será feito), favorecendo uma condução mais harmônica.</p>
          </div>
          <div class="tip-card">
            <span class="tip-badge">Dica 3 — Condução</span>
            <strong>Comunicação Firme e Antecipatória</strong>
            <p>No consultório, o profissional conduz a consulta com tom de voz firme, olhando para a criança e explicando tudo antes (ex.: explicar antes de subir na balança), sem ceder a choro ou birra.</p>
          </div>
          <div class="tip-card">
            <span class="tip-badge">Dica 4 — Consultório</span>
            <strong>Mínimo de Estímulos e Segurança</strong>
            <p>Mantenha a sala com mínimo de estímulos visuais/sensoriais, use protetores de tomadas e, se necessário à segurança da criança, tranque a porta retirando a chave da fechadura.</p>
          </div>
        </div>

        <div class="box-instrucional box-atencao" style="margin-top:1.5rem;">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Pontos Críticos e Lacunas Identificadas no Caso José Pedro</span>
          </div>
          <p>
            • <strong>Aspectos a investigar em detalhes:</strong> ausência de palavras aos 18 meses (apesar dos gestos para pedir), pouca interação social, brincadeira repetitiva (enfileirar carrinhos por cores), resistência a pares/irmão, sinais sensoriais (tampar os ouvidos), além de início, frequência, intensidade, ocorrência em outros ambientes e eventual perda de habilidades.<br><br>
            • <strong>Lacuna na consulta de enfermagem:</strong> José Pedro tem exatamente <strong>18 meses</strong> (dentro da faixa de 16 a 30 meses) e apresentou atrasos claros, porém a profissional <strong>deixou de aplicar o M-CHAT-R/F</strong> — instrumento disponível na Caderneta e no prontuário eletrônico que subsidiaria o encaminhamento.<br><br>
            • <strong>Investigação nutricional urgente:</strong> Diante da seletividade alimentar e suspeita de perda ponderal, é fundamental preencher os <strong>Marcadores de Consumo Alimentar</strong> no prontuário eletrônico e avaliar as <strong>curvas de crescimento</strong>.
          </p>
        </div>
      </div>
    `;
  },

  "sub-4-2": function () {
    return `
      <div class="academic-section">
        <h3>1. Observação Direta do Comportamento na Consulta</h3>
        <p>
          Além dos instrumentos padronizados, a observação direta da criança — analisando como ela se comunica, interage, explora o ambiente e responde a estímulos — é indispensável para embasar as condutas da equipe da APS. No caso de José Pedro, seis pilares comportamentais merecem atenção:
        </p>

        <div class="clinical-risks-grid">
          <div class="risk-chip-card">
            <strong>1. Contato Visual</strong>
            <p style="font-size:0.84rem; color:var(--gray-700); margin:0;">Averiguar ausência ou baixa frequência de contato visual durante as interações (como visto na triagem de José Pedro).</p>
          </div>
          <div class="risk-chip-card">
            <strong>2. Atenção Compartilhada</strong>
            <p style="font-size:0.84rem; color:var(--gray-700); margin:0;">Investigar se compartilha interesse por objetos alternando o olhar com o adulto ou seguindo o apontar e olhar de outra pessoa.</p>
          </div>
          <div class="risk-chip-card">
            <strong>3. Brincar Simbólico</strong>
            <p style="font-size:0.84rem; color:var(--gray-700); margin:0;">Verificar se apresenta faz de conta adequado à idade (alimentar boneca, simular ligação ao telefone) ou se limita a alinhar objetos.</p>
          </div>
          <div class="risk-chip-card">
            <strong>4. Resposta ao Nome</strong>
            <p style="font-size:0.84rem; color:var(--gray-700); margin:0;">Observar se atende quando chamada pelo nome, especialmente quando não está excessivamente absorta em outra atividade.</p>
          </div>
          <div class="risk-chip-card">
            <strong>5. Comportamentos Repetitivos</strong>
            <p style="font-size:0.84rem; color:var(--gray-700); margin:0;">Observar movimentos repetitivos, marcha na ponta dos pés, organização sistemática de carrinhos por cores e interesses circunscritos.</p>
          </div>
          <div class="risk-chip-card">
            <strong>6. Reatividade Sensorial</strong>
            <p style="font-size:0.84rem; color:var(--gray-700); margin:0;">Investigar respostas diferenciadas a sons (pressionar mãos nas orelhas), texturas alimentares, luminosidade, cheiros e toque físico.</p>
          </div>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Guia Ilustrado: Como Identificar os Primeiros Sinais do TEA (0 a 36 meses)</h3>
        <div class="diagram-scientific-card">
          <div class="diagram-scientific-header">
            <h4>Sinais de Alerta por Faixa Etária (Interação Social, Linguagem e Brincadeiras)</h4>
            <span>Fonte: Brasil, 2014 (adaptado) — Linha de Cuidado para Pessoas com TEA (MS, 2025)</span>
          </div>
          <div class="diagram-figure-box" style="max-width:880px; margin:0 auto;">
            <img src="assets/images/sinais-alerta-tea.png" alt="Figura 1 - Como identificar os primeiros sinais do TEA de 0 a 36 meses">
            <div class="diagram-caption">Síntese evolutiva dos sinais de alerta entre 0 e 36 meses nos três domínios observacionais.</div>
          </div>
        </div>

        <div class="box-instrucional box-saiba-mais">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Olhar Além do Recorte da Consulta</span>
          </div>
          <p>
            Nem todos os sinais aparecem em um único atendimento. A ausência pontual de determinado comportamento na consulta não é suficiente para descartá-lo: considere sempre a história longitudinal da criança, o relato dos familiares e suas manifestações na creche/escola e no domicílio.
          </p>
        </div>
      </div>
    `;
  },

  "sub-4-3": function () {
    return `
      <div class="academic-section">
        <h3>1. Escuta Qualificada das Preocupações Familiares</h3>
        <p>
          As percepções relatadas pelos familiares constituem uma fonte essencial para a identificação precoce de alterações no neurodesenvolvimento. No caso de Dona Ana, a enfermeira deve acolher suas falas sobre a comunicação apenas por gestos, o padrão de brincadeira e a restrição alimentar, investigando ainda desde quando ocorrem, se outros familiares notaram, as dificuldades do dia a dia e <strong>como está a saúde física e mental da própria mãe</strong>.
        </p>

        <div class="box-instrucional box-atencao">
          <div class="box-instrucional-header">
            ${SVG_ICONS.alertTriangle(16, '#92400e')}
            <span>Postura Ética e Acolhedora</span>
          </div>
          <p>
            • <strong>Evite minimizar as preocupações maternas</strong> com frases como <em>“cada criança tem seu tempo”</em>, especialmente diante de múltiplos sinais de alerta associados.<br>
            • Desfaça mitos e tabus que surjam na consulta e reconheça a família como protagonista no cuidado — muitas vezes os pais percebem os primeiros sinais antes dos serviços de saúde.
          </p>
        </div>
      </div>

      <div class="academic-section">
        <h3>2. Importância da Avaliação Multiprofissional na APS</h3>
        <p>
          Nenhum profissional trabalha isoladamente e o cuidado não deve ser fragmentado. Embora a entrada de José Pedro tenha sido pela consulta de puericultura com a enfermeira, o caso demanda atuação articulada de toda a equipe multiprofissional:
        </p>

        <table class="table-content">
          <thead>
            <tr>
              <th style="width:28%;">Profissional</th>
              <th>Atuação Específica no Caso José Pedro</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Médico(a)</td>
              <td>Avaliação clínica geral, investigação do desenvolvimento e diagnósticos diferenciais, além da articulação com a atenção especializada para avaliação por profissional habilitado a fechar diagnóstico.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Enfermeiro(a)</td>
              <td>Vigilância do crescimento e desenvolvimento, aplicação dos instrumentos de rastreamento (M-CHAT-R/F), acompanhamento longitudinal e coordenação do cuidado na APS.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Nutricionista</td>
              <td>Avaliação antropométrica e alimentar, investigação da seletividade alimentar, identificação de inadequações nutricionais e planejamento alimentar individualizado com monitoramento do estado nutricional.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Fonoaudiólogo(a)</td>
              <td>Avaliação da comunicação e linguagem, além da investigação de possíveis dificuldades relacionadas às habilidades orais e alimentares.</td>
            </tr>
            <tr>
              <td style="font-weight:700; color:var(--brand-primary);">Terapeuta Ocupacional</td>
              <td>Avaliação das questões sensoriais, habilidades funcionais e dificuldades nas atividades cotidianas, incluindo a alimentação.</td>
            </tr>
          </tbody>
        </table>

        <div class="box-instrucional box-pratica-clinica">
          <div class="box-instrucional-header">
            ${SVG_ICONS.stethoscope(16, 'var(--brand-secondary-dark)')}
            <span>Continuidade do Cuidado e Relatórios Multiprofissionais</span>
          </div>
          <p>
            A participação de outras especialidades na rede especializada deve ser articulada conforme necessidade, incentivando que os profissionais emitam relatórios clínicos que subsidiem um diagnóstico mais precoce. <strong>A suspeita de TEA não deve aguardar confirmação diagnóstica para iniciar intervenções</strong> — e a APS permanece como referência contínua da criança e da família mesmo após encaminhamento.
          </p>
        </div>

        <h4 style="font-size:1.1rem; font-weight:700; color:var(--brand-primary-dark); margin:2rem 0 0.75rem 0;">
          Referências do Módulo IV
        </h4>
        <div class="references-list-box">
          <p>BRASIL. Ministério da Saúde. <em>Linha de Cuidado para Pessoas com Transtorno do Espectro Autista – TEA</em>. Brasília: Ministério da Saúde, 2025. <a href="https://tecendooamanha.unb.br/wp-content/uploads/2025/09/linha_cuidado_pessoas_tea.pdf" target="_blank" rel="noopener">PDF</a></p>
          <p>BRASIL. Ministério da Saúde. <em>Caderneta da Criança: menino - passaporte da cidadania</em>. 7. ed. Brasília: Ministério da Saúde, 2024. <a href="https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-da-crianca/caderneta" target="_blank" rel="noopener">Ministério da Saúde</a></p>
        </div>

        <div class="box-instrucional box-saiba-mais" style="margin-top:1.25rem;">
          <div class="box-instrucional-header">
            ${SVG_ICONS.info(16, 'var(--brand-primary)')}
            <span>Próximos Passos Formativos</span>
          </div>
          <p>
            Após concluir a avaliação deste módulo sobre o caso José Pedro, você desbloqueará o <strong>Pós-Teste & Painel de Evolução</strong> para comparar seu aprendizado com o Diagnóstico Inicial. Em futuras atualizações da trilha, o Módulo V aprofundará a comunicação empática e o acolhimento aos familiares.
          </p>
        </div>
      </div>
    `;
  }
};

window.MODULE_CONTENT_RENDERERS = MODULE_CONTENT_RENDERERS;
