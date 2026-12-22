// Decisões do Design System tomadas fora do Figma. Para mudar uma decisão,
// acrescente uma nova no fim da lista e diga qual ela substitui.
export const DECISOES = [
  {
    id: "dec-01",
    titulo: "Quando o LINA e o Interfaces divergem",
    data: "nov/2026",
    figma:
      "O LINA (biblioteca de componentes) e o Interfaces (telas) às vezes trazem valores diferentes para o mesmo elemento.",
    adotado: "Vale o Interfaces.",
    circunstancia:
      "As telas do Interfaces mostram como os componentes são usados de fato, e nem toda mudança feita nelas voltou para a biblioteca.",
    motivo:
      "O site implementa as telas. Seguir o Interfaces evita que um componente fique diferente da tela que o usa.",
    onde: "Todo o Design System.",
    rever: "Se a biblioteca for atualizada para coincidir com as telas.",
  },
  {
    id: "dec-02",
    titulo: "Foco por teclado",
    data: "nov/2026 (campos de texto em dez/2026)",
    figma: "Não define estado de foco.",
    adotado:
      "Contorno sólido de 2px em Laranja_E, afastado 2px do elemento, em :focus-visible, em todo elemento interativo, inclusive campos de texto (tokens --foco-*).",
    circunstancia:
      "O anel padrão do Bootstrap, uma sombra a 25%, quase não aparece sobre o branco.",
    motivo:
      "Foco visível é exigência de acessibilidade. Laranja_E tem contraste de 5,4:1 sobre o branco e 5,2:1 sobre o Off_white, acima do mínimo de 3:1. Nos campos, a mesma regra evita uma exceção: o erro muda a cor da borda e o foco é um contorno por fora, então os dois continuam distinguíveis.",
    onde: "Todos os componentes interativos. Tokens em src/scss/_tokens.scss.",
    pagina: "guia-estilo-tokens",
    rever: "Se o design definir um estado de foco.",
  },
  {
    id: "dec-03",
    titulo: "Hover e pressionado do botão",
    data: "dez/2026",
    figma: "O componente Botão_p só tem os estados ativo e inativo.",
    adotado:
      "Hover: a 1ª hierarquia escurece 15% (com destaque) ou clareia 10% (neutro); a 2ª preenche com a cor. Pressionado: escurece 30% (com destaque) ou fica Preto (neutro), igual nas duas hierarquias. A borda acompanha o fundo.",
    circunstancia:
      "Os valores anteriores, do padrão do Bootstrap, quase não separavam o pressionado do hover: diferença de cor (ΔE) de 1,95 no laranja, 0,6 no neutro e nenhuma no contorno.",
    motivo:
      "O clique acontece com o mouse já sobre o botão, então o pressionado precisa se distinguir do hover. Os novos valores ficam a ΔE 5 a 12 do hover, e o texto branco mantém contraste acima de 6,9:1. Clarear o laranja para Laranja_M deixaria o texto branco abaixo do mínimo (3,1:1).",
    onde: "UiButton (src/components/ui/UiButton.vue).",
    pagina: "guia-estilo-botao",
    rever: "Se o design definir esses estados.",
  },
  {
    id: "dec-04",
    titulo: "Botão de contorno neutro só com ícone",
    data: "dez/2026",
    figma:
      "Nas variantes de 2ª hierarquia, neutras e só com ícone, a borda e o ícone usam Preto. Nas demais variantes neutras, Cinza_E.",
    adotado: "Cinza_E em todas as variantes neutras.",
    circunstancia:
      "A diferença aparece só em 4 das 48 variantes e é pequena (ΔE 5,1), o que indica um descuido no arquivo.",
    motivo: "Consistência entre as variantes, com uma única cor neutra.",
    onde: "UiButton.",
    pagina: "guia-estilo-botao",
    rever: "Se o design confirmar o Preto como intencional.",
  },
  {
    id: "dec-05",
    titulo: "Cor do título do item de lista",
    data: "nov/2026",
    figma:
      "O título usa #000000, uma cor fora da paleta e sem variável vinculada.",
    adotado: "Preto (--Preto, #1f1f1f).",
    circunstancia: "A paleta do Design System não tem preto puro.",
    motivo:
      "O projeto usa só tokens de cor. Sobre fundo claro, os dois tons são lidos como preto (ΔE 7,1).",
    onde: "UiItemLista.",
    pagina: "guia-estilo-item-lista",
    rever: "Se a paleta ganhar um preto puro.",
  },
  {
    id: "dec-06",
    titulo: "Hover do item de lista",
    data: "nov/2026",
    figma:
      "O item lista não tem estado de hover. Nas telas do Interfaces, o item da página atual tem título e seta em Laranja_E.",
    adotado:
      "No hover, título e seta ficam em Laranja_E, como no item atual. O foco segue a regra geral (dec-02).",
    circunstancia:
      "O menu da página Sobre, anterior ao Design System, já usava Laranja_E no hover.",
    motivo:
      "Usa a cor que o próprio Figma dá ao item atual. Laranja_E tem 5,4:1 de contraste sobre o branco, adequado para texto de 14px. O Azul_M, usado no hover do cabeçalho, tem 3,7:1 e só serve para texto grande.",
    onde: "UiItemLista e, por consequência, UiMenuLateral.",
    pagina: "guia-estilo-item-lista",
    rever: "Se o design definir o hover de itens de navegação.",
  },
  {
    id: "dec-07",
    titulo: "Foto que não carregou no item de lista",
    data: "dez/2026",
    figma:
      "O avatar do item lista tem fundo Laranja_E sob a foto. Não há variante sem foto.",
    adotado: "Se a foto não carregar, ela some e fica só o círculo Laranja_E.",
    circunstancia: "O Figma não prevê falha no carregamento da imagem.",
    motivo:
      "Mostra o fundo que o próprio avatar já tem, em vez do ícone de imagem quebrada do navegador.",
    onde: "UiItemLista.",
    pagina: "guia-estilo-item-lista",
    rever: "Quando existir um componente de avatar com imagem de reserva.",
  },
  {
    id: "dec-08",
    titulo: "Menu lateral na rolagem",
    data: "nov/2026",
    figma:
      "A página Sobre do Interfaces não mostra o que acontece com o menu quando a página rola.",
    adotado:
      "No desktop, o menu fica fixo ao rolar (position: sticky), abaixo do cabeçalho do site.",
    circunstancia:
      "O menu da página Sobre, anterior ao Design System, já se comportava assim.",
    motivo:
      "Mantém a navegação à vista em páginas longas, como as do guia de estilo.",
    onde: "UiMenuLateral.",
    pagina: "guia-estilo-menu-lateral",
    rever: "Se o design definir outro comportamento.",
  },
  {
    id: "dec-09",
    titulo: "Hover das abas",
    data: "nov/2026",
    figma:
      "As abas têm os estados selecionado, ativo e inativo, sem hover. A selecionada usa negrito.",
    adotado:
      "No hover, só a cor muda para Laranja_E; o peso da fonte continua o mesmo.",
    circunstancia: "As abas de texto ficam lado a lado numa faixa.",
    motivo:
      "Passar para negrito no hover alargaria a aba e empurraria as vizinhas.",
    onde: "UiAbas.",
    pagina: "guia-estilo-abas",
    rever: "Se o design definir o hover das abas.",
  },
  {
    id: "dec-10",
    titulo: "Espaço acima da faixa de abas",
    data: "dez/2026",
    figma:
      "No desktop, a faixa de abas (tab_horizontal_txt) tem 20px de espaço interno acima das abas.",
    adotado:
      "O componente não inclui esse espaço. Cada página define a distância até o bloco de cima.",
    circunstancia:
      "A distância acima das abas depende do que vem antes em cada tela.",
    motivo:
      "Espaço entre blocos é papel do layout da página. Dentro do componente, ele se somaria às margens de cada tela.",
    onde: "UiAbas.",
    pagina: "guia-estilo-abas",
    rever: "Se várias telas precisarem exatamente desses 20px.",
  },
  {
    id: "dec-11",
    titulo: "Troca de celular para desktop",
    data: "dez/2026",
    figma:
      "Há grids de celular (6 colunas) e de desktop (12 colunas), mas o Figma não diz em que largura um vira o outro.",
    adotado: "768px, para o grid e para todos os tokens que mudam de valor.",
    circunstancia:
      "É o ponto de quebra que o site já usava (o md do Bootstrap).",
    motivo:
      "Um único ponto de troca evita telas com parte do conteúdo no tamanho de celular e parte no de desktop.",
    onde: "Tokens responsivos (src/scss/_tokens.scss e src/scss/styles.scss) e componentes do Design System.",
    pagina: "guia-estilo-tokens",
    rever: "Se o design definir pontos de quebra.",
  },
  {
    id: "dec-12",
    titulo: "Altura dos campos de texto",
    data: "dez/2026",
    figma:
      "Campos de uma linha com 32px no componente caixa_texto e 30px nas telas do Interfaces, no desktop e no celular.",
    adotado:
      "38px no desktop e 48px no celular, a mesma altura dos botões (--control-height-desk e --control-height-mobile).",
    circunstancia:
      "Valor em produção desde ago/2026, ajustado junto com a altura dos botões em cerca de 20 telas. Não foi possível confirmar com o design se esse ajuste seguiu uma orientação.",
    motivo:
      "No celular, 48px é o tamanho de toque recomendado, e os 30 a 32px do Figma ficam abaixo dele. Nas barras com campo e botão lado a lado, as alturas precisam coincidir. Voltar aos valores do Figma mudaria todas essas telas.",
    onde: ".form-control e .form-select (src/scss/inputs.scss) e as caixas de texto do Design System.",
    pagina: "guia-estilo-caixa-texto",
    rever:
      "Se o design definir outra altura, ou quando o campo do Design System for construído.",
  },
  {
    id: "dec-13",
    titulo: "Estado validado do campo",
    data: "dez/2026",
    figma:
      "No estado validado, a borda do campo e o texto de apoio usam Positivo_M.",
    adotado: "Borda em Positivo_M e texto de apoio em Positivo_E.",
    circunstancia:
      "Positivo_M sobre o branco tem contraste de 3,3:1, abaixo do mínimo de 4,5:1 para texto pequeno.",
    motivo:
      "Segue a regra de cores do próprio Figma, com tons E para texto e M para figuras. Positivo_E tem 7,1:1. A borda pode ficar em Positivo_M, porque para elementos gráficos o mínimo é 3:1.",
    onde: "Entrada de dado e caixas de texto do Design System.",
    pagina: "guia-estilo-entrada-dado",
    rever: "Se o design rever a cor do estado validado.",
  },
  {
    id: "dec-14",
    titulo: "Texto do botão de lista suspensa",
    data: "dez/2026",
    figma:
      "No Seletor_lista, o texto tem 14px com o estilo botão/unico quando fechado e 16px sem estilo vinculado quando aberto.",
    adotado: "14px, com o estilo botão/unico, nos dois estados.",
    circunstancia:
      "O tamanho de 16px não está ligado a nenhum estilo de texto, o que indica um desvio no arquivo.",
    motivo:
      "O botão não muda de tamanho ao abrir e segue o estilo de texto dos demais botões.",
    onde: "Seletor_lista do Design System (UiSeletorLista).",
    pagina: "guia-estilo-seletor-lista",
    rever: "Se o design confirmar os 16px como intencionais.",
  },
  {
    id: "dec-15",
    titulo: "Alertas de aviso",
    data: "dez/2026",
    figma:
      "O componente Alerta tem os tipos erro, sucesso e informe. Não há tipo aviso.",
    adotado:
      "Na migração, cada alerta de aviso do Bootstrap (alert-warning) passa a erro ou a informe, conforme o sentido da mensagem.",
    circunstancia: "O código usa alert-warning em 3 lugares.",
    motivo:
      "Mantém só os tipos do Figma, sem criar uma cor de aviso fora da paleta.",
    onde: "Alerta do Design System (UiAlerta) e os usos atuais de alert-warning.",
    pagina: "guia-estilo-alerta",
    rever: "Se o design criar um tipo aviso.",
  },
  {
    id: "dec-16",
    titulo: "Altura do botão de lista suspensa",
    data: "dez/2026",
    figma:
      "O Seletor_lista tem 38px e não tem variante para celular. Nas telas do Interfaces, aparece com 32px, de uma versão anterior da biblioteca: a cópia do componente guardada no Interfaces ainda tem 32px.",
    adotado:
      "38px no desktop e 48px no celular, como o botão (Botão_p) e os campos (dec-12), trocando em 768px.",
    circunstancia:
      "Os botões de lista suspensa atuais do site já têm 38px no desktop e 48px no celular, pela regra global dos botões.",
    motivo:
      "O 38 é o valor mais recente do LINA. No celular, 48px dá a mesma área de toque dos botões ao lado e mantém a altura que os botões de lista do site já têm.",
    onde: "Seletor_lista do Design System (UiSeletorLista).",
    pagina: "guia-estilo-seletor-lista",
    rever:
      "Se o design definir um tamanho compacto ou uma variante para celular.",
  },
  {
    id: "dec-17",
    titulo: "Todo toggle é azul, com 28×16",
    data: "dez/2026",
    figma:
      'O componente toggle tem 28×16, com trilho Azul_M (ligado) ou Cinza_M (desligado). É o usado nas telas do Interfaces, em cerca de 200 lugares, com texto de 12px a 10px. Uma versão com texto, maior (37×22), ligada em Laranja_E e com texto de 14px a 16px (nó 5427:202 do LINA), aparece só numa opção da tela de Percursos, "Tornar essa coleção em percurso", em 4 instâncias.',
    adotado:
      "Todo toggle tem 28×16, ligado em Azul_M e desligado em Cinza_M, com ou sem texto. O texto fica a 10px, no estilo rótulo (decisão dec-18).",
    circunstancia:
      "A versão laranja e maior aparece numa única opção de uma única tela, sem motivo aparente para diferir dos demais toggles.",
    motivo:
      "Foi tratada como inconsistência do arquivo: o mesmo controle com duas cores e dois tamanhos confundiria quem usa o site. O azul segue o componente e quase todas as telas. O trilho Azul_M tem 3,7:1 sobre o branco, acima do mínimo de 3:1 para elementos gráficos.",
    onde: "Toggle do Design System (UiToggle).",
    pagina: "guia-estilo-toggle",
    rever:
      "Se o design confirmar um toggle de destaque, laranja e maior, para opções isoladas.",
  },
  {
    id: "dec-18",
    titulo: "Texto ao lado dos controles",
    data: "dez/2026",
    figma:
      "O Seletor (rádio) e o checkbox do LINA não têm texto, e a versão do toggle com texto é a laranja, que não foi seguida (dec-17). Nas telas do Interfaces, o texto do rádio e do toggle tem 12px no desktop e 10px no celular (estilo rótulo). Fica a 8px do rádio e a 10px do toggle, às vezes em Cinza_E, às vezes em Preto. O checkbox só aparece sem texto, sobre os cards de Coleções.",
    adotado:
      "Texto em Cinza_E. No rádio e no toggle, estilo rótulo (tokens --rotulo-*), a 8px do rádio e a 10px do toggle. No checkbox, estilo parágrafo (tokens --p-*, 14px), a 8px da caixa.",
    circunstancia:
      "O site usa checkbox com texto em formulários, como na escolha de licenças, e o Figma não tem esse caso. Com o texto do rádio (12px), a caixa de 24px do checkbox ficava desproporcional.",
    motivo:
      "Rádio e toggle seguem o padrão mais frequente das telas. No checkbox, 14px é o tamanho do texto do item de menu ao lado do check e do rádio nos filtros da Rede e do Acervo. Cinza_E é a cor do texto do toggle em todas as telas, e a mesma cor nos três controles deixa os formulários uniformes.",
    onde: "Seletor (rádio), checkbox e toggle do Design System.",
    pagina: "guia-estilo-seletor",
    rever:
      "Se o design definir o texto desses controles ou um checkbox com texto.",
  },
  {
    id: "dec-19",
    titulo: "Controles inativos",
    data: "dez/2026",
    figma:
      "Só o Seletor (rádio) tem estado inativo: borda Cinza_C, sem fundo e sem ponto. O checkbox, o toggle, o Seletor_lista e o item_menu não têm.",
    adotado:
      "Rádio, checkbox e toggle inativos em Cinza_C: borda e ponto do rádio, desenho do checkbox, trilho do toggle e o texto ao lado. O Seletor_lista inativo fica com opacidade de 0,4, como o botão. O item de menu inativo tem texto e ícones em Cinza_C.",
    circunstancia:
      "O site já tem controles e opções de menu desativados, como um modo de busca ainda indisponível.",
    motivo:
      "Estende a regra do único controle que tem esse estado no Figma. O Seletor_lista é um botão e segue o Botão_p. Pelas regras de acessibilidade (WCAG), elementos inativos não têm contraste mínimo.",
    onde: "Seletor (rádio), checkbox, toggle e Seletor_lista do Design System.",
    pagina: "guia-estilo-seletor",
    rever: "Se o design definir o estado inativo desses componentes.",
  },
  {
    id: "dec-20",
    titulo: "Hover dos controles",
    data: "dez/2026",
    figma: "Nenhum dos controles tem estado de hover.",
    adotado:
      "Rádio, checkbox e toggle: só o cursor muda, no controle e no texto. Seletor_lista fechado: o fundo Off_white recebe 8% de Cinza_E, a cor do conteúdo; aberto, o botão mantém a cor de aberto mesmo com o mouse sobre ele. Item de menu: fundo Preto.",
    circunstancia:
      "Os controles têm de 12 a 28px. O Seletor_lista e o menu ocupam áreas maiores, como um botão.",
    motivo:
      "Se o desenho de um controle pequeno muda no hover, ele parece marcado antes do clique. No Seletor_lista, com 8% de mistura, o texto Cinza_E fica com 11:1 sobre o fundo, acima do mínimo de 4,5:1. No menu, o texto Off_white tem 15,7:1 sobre o Preto.",
    onde: "Seletor (rádio), checkbox, toggle e Seletor_lista do Design System.",
    pagina: "guia-estilo-seletor",
    rever: "Se o design definir o hover desses componentes.",
  },
  {
    id: "dec-21",
    titulo: "Menu de opções escuro",
    data: "dez/2026",
    figma:
      "No item_menu do LINA, o modo escuro tem texto de 16px sem estilo vinculado, e o claro tem 14px (parágrafo/desk). Nas telas do Interfaces, o menu é sempre escuro, com texto de 14px (parágrafo/desk). O foco não é definido.",
    adotado:
      "Texto de 14px (estilo parágrafo). Nos itens do menu, o contorno de foco fica por dentro do item e usa Laranja_M, em vez do Laranja_E da decisão dec-02.",
    circunstancia:
      "O fundo do menu escuro é Cinza_E, e o Laranja_E sobre ele tem contraste de 2,5:1.",
    motivo:
      "O 14px segue as telas e o modo claro do LINA. O 16px sem estilo indica um desvio, como na dec-14. Para o foco, o mínimo é 3:1: o Laranja_M tem 4,3:1 sobre o Cinza_E e 5,3:1 sobre o Preto do hover, e continua na família do laranja.",
    onde: "Menu do Seletor_lista do Design System (UiSeletorLista).",
    pagina: "guia-estilo-seletor-lista",
    rever: "Se o design definir o texto do modo escuro ou o foco dos itens.",
  },
  {
    id: "dec-22",
    titulo: "Botão de lista suspensa neutro, com menu escuro",
    data: "dez/2026",
    figma:
      "O Seletor_lista tem a propriedade Destaque: aberto, o botão com destaque fica Laranja_E, e o neutro fica Cinza_E. O menu que ele abre (menu_opções) existe em versão escura (Cinza_E) e clara (Off_white), mas não laranja. Nas 12 páginas prontas do Interfaces, os 202 Seletor_lista são neutros e os 11 menus desenhados são escuros.",
    adotado:
      "O Seletor_lista é sempre neutro e abre o menu escuro: fechado, fundo Off_white com conteúdo Cinza_E; aberto, fundo Cinza_E, a mesma cor do menu. As variantes com destaque e o menu claro não são oferecidas.",
    circunstancia:
      "Botão aberto e menu de cores diferentes (laranja com cinza escuro, ou cinza escuro com claro) parecem duas peças sem relação. O site usa o menu claro em 16 listas de formulário e de busca, todas ligadas a campos, e o Figma não desenha a lista aberta em formulário.",
    motivo:
      "Com botão e menu da mesma cor, o menu parece sair do botão. Nenhuma tela usa o destaque. A lista aberta em formulário fica para a etapa Entrada de dado, junto com o botão de lista dentro do campo (Seletor_lista em Cinza_M), que é o caso desses formulários.",
    onde: "Seletor_lista do Design System (UiSeletorLista).",
    pagina: "guia-estilo-seletor-lista",
    rever:
      "Na etapa Entrada de dado, para a lista dos formulários, ou se uma tela precisar de um Seletor_lista com destaque.",
  },
  {
    id: "dec-23",
    titulo: "Lista aberta dos campos",
    data: "dez/2026",
    figma:
      'A caixa_texto desenha a lista do auto-complete: o próprio campo cresce, e as sugestões aparecem abaixo de uma linha Cinza_M, no mesmo fundo Off_white e dentro da mesma borda. Ela aparece em 3 telas do Interfaces (cadastro de coletivo, edição de perfil coletivo e vocabulários). A caixa com chevron ("Selecione") e o rótulo com chevron (o Seletor_lista dentro do campo) não têm a lista aberta desenhada.',
    adotado:
      "A caixa de opções e a caixa com sugestões abrem a lista do próprio campo, como no auto-complete. O rótulo com chevron abre o menu escuro do seletor de lista (dec-21 e dec-22). Esta decisão completa a dec-22 e corrige a circunstância dela: o Figma desenha a lista do auto-complete, e o site tem 17 listas claras ligadas a campos (10 rótulos com chevron, 4 caixas de seleção e 3 auto-completes), e não 16.",
    circunstancia:
      "O site usa, nesses 17 casos, uma lista branca solta, com sombra, abaixo do campo.",
    motivo:
      "A lista acompanha a cor de quem a abre: o campo claro abre uma lista clara, e o rótulo escuro abre o menu escuro, como o seletor de lista fora do campo. A lista do campo segue o único desenho do Figma para esse caso.",
    onde: "Caixa de opções, caixa com sugestões e rótulo com lista do Design System.",
    pagina: "guia-estilo-caixa-texto",
    rever:
      "Se o design desenhar a lista aberta da caixa de seleção ou do rótulo com chevron.",
  },
  {
    id: "dec-24",
    titulo: "Item em destaque na lista do campo",
    data: "dez/2026",
    figma:
      "No auto-complete, o item em destaque tem fundo Laranja_C e texto Laranja_E. Os itens têm 12px (rótulo/desk), a 4px um do outro, o que dá 18px por linha. A lista não está desenhada para o celular.",
    adotado:
      "Item em destaque com fundo Laranja_C e texto Cinza_E. O mouse e as setas do teclado destacam o mesmo item. Os itens têm 12px também no celular e pelo menos 24px de altura.",
    circunstancia:
      "Laranja_E sobre Laranja_C tem contraste de 4,2:1, abaixo do mínimo de 4,5:1 para texto de 12px.",
    motivo:
      "Cinza_E sobre Laranja_C tem 10,2:1, e o fundo laranja continua marcando o item. No celular, os 10px do rótulo ficariam pequenos para ler e tocar. Os 24px são a área mínima de toque das regras de acessibilidade (WCAG 2.5.8).",
    onde: "Lista da caixa de opções e da caixa com sugestões (UiListaCampo).",
    pagina: "guia-estilo-caixa-texto",
    rever: "Se o design desenhar a lista no celular ou rever o destaque.",
  },
  {
    id: "dec-25",
    titulo: "Estados do campo que o Figma não desenha",
    data: "dez/2026",
    figma:
      "A caixa_texto não tem estado inativo nem hover, e o ícone à direita (plus-square-fill, Cinza_E) também não tem hover. A propriedade Destaque deixa a borda e o rótulo em Azul_E; nas telas, aparece só na linha de redes sociais do perfil, sem indicar quando se aplica.",
    adotado:
      "Campo inativo com borda, texto e ícone em Cinza_C, sobre o Off_white. A caixa não muda no hover. O ícone de ação fica Laranja_E no hover e fica inativo, em Cinza_C, enquanto não há o que adicionar (por exemplo, sem texto digitado ou sem opção escolhida no rótulo). O Destaque não vira um estado: o foco é o contorno da decisão dec-02.",
    circunstancia:
      "O site tem campos desativados, como as redes já adicionadas no perfil, e ações dentro do campo, como adicionar uma rede ou um tema. No perfil, o botão de adicionar rede já fica desativado enquanto falta a rede ou o endereço.",
    motivo:
      "O inativo segue o dos controles (dec-19). A caixa é grande, e o cursor de texto já mostra que ela recebe digitação; uma borda diferente no hover se confundiria com o erro e o validado. O hover do ícone segue o dos itens pequenos (dec-06 e dec-09): o Laranja_E tem 5,2:1 sobre o Off_white, acima do mínimo de 3:1 para ícones. Pelas regras de acessibilidade (WCAG), elementos inativos não têm contraste mínimo.",
    onde: "Caixas de texto do Design System.",
    pagina: "guia-estilo-caixa-texto",
    rever: "Se o design definir esses estados ou o uso do Destaque.",
  },
  {
    id: "dec-26",
    titulo: "Contador de caracteres",
    data: "dez/2026",
    figma:
      'O Figma não tem contador. Nas telas, o texto de apoio da entrada_dado às vezes diz o limite, como "Máximo 500 caracteres.".',
    adotado:
      'Contador opcional na linha do texto de apoio, à direita, no formato "38 / 500 caracteres". Substitui o "Máximo 500 caracteres.". Quando já existe texto de apoio, a contagem fica numa linha própria, logo abaixo dele ("Preenchimento obrigatório." e, embaixo, "12 / 255 caracteres"), em qualquer largura. Acima do limite, fica em Negativo_E.',
    circunstancia:
      'O site tem 7 contadores em formulários (coleções, coletivos e comentários), todos abaixo do campo e à direita, mas com formatos diferentes, como "12 / 255 caracteres" e "12/500".',
    motivo:
      'Um formato só, no lugar em que o site e o Figma já põem esse tipo de informação. A palavra "caracteres" explica o número. Na mesma linha do texto de apoio, a contagem crescendo empurrava parte dele para a linha de baixo enquanto se digitava, conforme a largura; em linha própria, isso não acontece. O campo não deixa digitar além do limite; o vermelho só aparece quando um texto antigo já passa dele.',
    onde: "Entrada de dado e caixa de texto do Design System.",
    pagina: "guia-estilo-entrada-dado",
    rever: "Se o design desenhar um contador.",
  },
  {
    id: "dec-27",
    titulo: "Cursor de bloqueio nos inativos",
    data: "dez/2026",
    figma: "Não define o cursor dos elementos inativos.",
    adotado:
      "Todo componente inativo do Design System mostra o cursor de bloqueio (not-allowed): campos, rádio, checkbox, toggle, seletor de lista e seus itens, itens da lista dos campos, botão e o ícone de ação da caixa de texto.",
    circunstancia:
      "O site já usa esse cursor em 29 lugares, em botões e campos desativados. Os controles do Design System usavam o cursor normal.",
    motivo:
      "O cursor explica, antes do clique, por que nada acontece, e deixa os inativos do Design System iguais aos do resto do site. Completa as cores de inativo das decisões dec-19 e dec-25.",
    onde: "Todos os componentes do Design System com estado inativo.",
    pagina: "guia-estilo-seletor",
    rever: "Se o design definir o cursor dos elementos inativos.",
  },
  {
    id: "dec-28",
    titulo: "Fechar e ação do alerta",
    data: "dez/2026",
    figma:
      'O Alerta tem, à direita, um X (20px no desktop e 16px no celular) ou uma ação em texto, como "cancelar" ou "visualizar", em itálico sublinhado de 12px ou 10px. Não define hover, foco nem área de toque.',
    adotado:
      'O X e a ação em texto têm área de toque de 24px, sem mudar o desenho. No hover, só o cursor muda. O foco é o contorno da decisão dec-02 (Laranja_E) nos alertas sem destaque e Branco nos alertas com destaque. O X se chama "Fechar aviso" para o leitor de tela.',
    circunstancia:
      'No alerta com destaque, o fundo é Negativo_E, Positivo_E ou Cinza_E. O X dos alertas atuais do site se chama "Close".',
    motivo:
      "24px é o alvo mínimo da WCAG (2.5.8); o X, de 16px a 20px, e a ação, de 14px a 16px de altura, ficariam abaixo dele. O hover segue o dos controles pequenos (dec-20): mudar o desenho parece marcar algo. O Laranja_E tem 1,2:1 sobre o Negativo_E, 1,3:1 sobre o Positivo_E e 2,5:1 sobre o Cinza_E, abaixo do mínimo de 3:1; o Branco tem 6,4, 7,1 e 13,4:1. Sem destaque, o Laranja_E tem de 4,7 a 5,2:1 sobre os fundos claros.",
    onde: "Alerta do Design System (UiAlerta).",
    pagina: "guia-estilo-alerta",
    rever: "Se o design definir o hover ou o foco do alerta.",
  },
  {
    id: "dec-29",
    titulo: "Pilha de alertas flutuantes",
    data: "dez/2026",
    figma:
      "Nas telas do Interfaces, os 26 alertas flutuantes ficam centralizados a 80px do topo no desktop, logo abaixo do cabeçalho; 20 deles têm 350px de largura e 6 se ajustam ao texto (de 311px a 492px). No celular, ocupam a largura com 16px de margem, logo abaixo do cabeçalho. Não há alertas empilhados.",
    adotado:
      "No desktop, a pilha fica centralizada a 80px do topo, e cada alerta tem de 350px a 600px de largura, crescendo com o texto. No celular, fica a 16px do topo da janela (mais a área segura do aparelho), com 16px nas laterais. Até 3 alertas (o máximo do useToast), o mais novo em cima, com 8px entre eles. O tempo para sumir pausa com o mouse e com o foco sobre o alerta. A pilha fica acima dos modais. O erro é anunciado ao leitor de tela como alert, e o sucesso e o informe como status.",
    circunstancia:
      "O site tem 9 telas com alertas flutuantes do AppToast e 4 com flutuantes feitos à mão, cada uma com a própria posição: 80px do topo no desktop e de 12px a 20px no celular. No celular, o cabeçalho rola com a página.",
    motivo:
      "O desktop segue as telas e o código atual. A largura mínima é a da maioria dos alertas do Figma, e a máxima evita linhas longas demais. No celular, logo abaixo do cabeçalho, o alerta ficaria solto no meio da tela depois de rolar a página. Pausar com o foco deixa ler e fechar pelo teclado antes de o alerta sumir (WCAG 2.2.1). O alert interrompe a leitura, então fica só para o erro.",
    onde: "Pilha de alertas do Design System (UiPilhaAlertas).",
    pagina: "guia-estilo-alerta",
    rever: "Se o design desenhar a pilha ou a posição no celular.",
  },
  {
    id: "dec-30",
    titulo: "Interação da tag",
    data: "dez/2026",
    figma:
      "A Tag tem os estados disponível, selecionado e indisponível, e um X opcional à direita (13px no desktop e 10px no celular). Não define hover, foco, área de toque nem o que fazer com um texto longo.",
    adotado:
      "Tag clicável disponível: no hover, contorno e texto em Laranja_E. Tag selecionada: no hover, só o cursor muda. O X tem área de toque de 24px e, no hover, só o cursor muda. O foco é o contorno Laranja_E (dec-02), e Branco no X da tag selecionada. A tag indisponível clicável fica desativada, com o cursor de bloqueio (dec-27). O texto fica numa linha só e termina em reticências se não couber.",
    circunstancia:
      "O site tem tags que levam à busca (os assuntos da imagem e as tags da coleção) e tags com X em formulários e filtros, onde o X é hoje um botão dentro de outro botão. A tag tem altura fixa: 32px, ou 24px nos cards.",
    motivo:
      "O hover segue o dos itens pequenos (dec-06 e dec-09): o Laranja_E tem 5,4:1 sobre o branco. Na selecionada, que já é laranja, mudar o desenho a faria parecer desmarcada. O X segue o do alerta (dec-28), e o Branco tem 5,4:1 sobre o Laranja_E, onde o contorno laranja não apareceria. Com a altura fixa, o texto não pode quebrar a linha.",
    onde: "Tag do Design System (UiTag).",
    pagina: "guia-estilo-tags",
    rever: "Se o design definir o hover, o foco ou o texto longo da tag.",
  },
  {
    id: "dec-31",
    titulo: "Tags adicionadas num campo",
    data: "dez/2026",
    figma:
      "A composição Tags da página Entrada de dado mostra, 12px abaixo do campo, as tags adicionadas com X, numa versão antiga e cinza da Tag. Nas telas, as tags adicionadas aparecem selecionadas (Laranja_E) no Cadastro de obras e na Busca avançada, em cerca de 90 instâncias, e disponíveis (contorno Cinza_E) nos Temas de interesse do Perfil e no Envio de imagem no celular, em cerca de 50.",
    adotado:
      "As tags adicionadas ficam selecionadas (fundo Laranja_E, texto Branco), com X, 12px abaixo do campo e a 8px uma da outra. Uma tag repetida não entra, e as já escolhidas saem das sugestões. Ao remover uma tag pelo X, o foco vai para o X da tag que ficou no lugar (ou da anterior, se era a última); se não sobrar nenhuma, volta ao campo.",
    circunstancia:
      "O site já usa a tag laranja com X em todos os campos com tags: interesses do perfil e do coletivo, tags da imagem, obras e busca.",
    motivo:
      "A laranja é a maioria no Figma e é a que o site já usa, e deixa formulários e busca iguais. Sem levar o foco a um lugar próximo, quem usa o teclado voltaria ao início da página depois de cada remoção.",
    onde: "Campo de tags do Design System (UiCampoTags) e grupo de tags (UiGrupoTags).",
    pagina: "guia-estilo-tags",
    rever: "Se o design definir uma cor única para as tags adicionadas.",
  },
  {
    id: "dec-32",
    titulo: "Escala, forma e reserva do avatar",
    data: "dez/2026",
    figma:
      "O avatar de pessoa tem 70px, quadrado com raio 8; o de coletivo é um círculo de 50px no desktop e 30px no celular; o do cabeçalho tem 24px, com raio 3. Nas telas, aparecem também com 100, 46 e 36px, com raios de 8, 5 e 6. Sem foto, a pessoa fica em Laranja_E com a silhueta mais clara, e o coletivo, num círculo Laranja_E com o ícone de grupo em Branco.",
    adotado:
      "Tamanhos fixos de 24, 30, 36, 50, 70 e 100px. A pessoa é sempre um quadrado, com raio de 3, 5, 6, 8, 8 e 8px; o coletivo é sempre um círculo. Sem foto, ou quando a imagem não carrega, aparece a reserva do Figma, desenhada com ícones: silhueta em Laranja_M sobre Laranja_E para a pessoa e grupo em Branco sobre Laranja_E para o coletivo. O texto alternativo fica vazio quando o nome aparece ao lado.",
    circunstancia:
      "O site usa 13 tamanhos de avatar, de 20px a 70px, e mostra pessoas em círculos em comentários, sugestões, notificações e listas. A reserva atual é uma imagem de 70px.",
    motivo:
      "Uma escala curta cobre os tamanhos do Figma e das telas e evita variações de poucos pixels. Os raios repetem os do Figma em cada tamanho; o de 30px segue a proporção. A forma diferencia pessoa de coletivo. Os ícones ficam nítidos em qualquer tamanho. Repetir o nome no texto alternativo faria o leitor de tela dizê-lo duas vezes.",
    onde: "Avatar do Design System (UiAvatar).",
    pagina: "guia-estilo-avatar",
    rever: "Se o design definir a escala de tamanhos do avatar.",
  },
  {
    id: "dec-33",
    titulo: "Interação do thumbnail",
    data: "dez/2026",
    figma:
      "O thumbnail tem os estados selecionado (traço Azul_M de 6px no desktop e 3px no celular), ativo, inativo (imagem a 20%) e adicionar (ícone de mais em Cinza_M). As telas de envio mostram também selos sobre a imagem: Positivo_M a 50% com ícone de confirmação, para dados completos, e Negativo_M a 50% com ícone de alerta, para erro. Não define hover nem foco.",
    adotado:
      'O thumbnail é um botão; o selecionado é anunciado com aria-current. No hover, só o cursor muda; no adicionar, o ícone fica Laranja_E. O foco é o contorno Laranja_E (dec-02), afastado 2px além do traço azul no selecionado. O inativo fica desativado, com o cursor de bloqueio (dec-27). Os selos "completo" e "erro" seguem as telas. Uma imagem que não carrega dá lugar a um ícone de arquivo de imagem em Cinza_M.',
    circunstancia:
      "O thumbnail aparece na faixa de imagens do envio, onde escolhe a imagem mostrada em tamanho grande. O site já mostra o selo de dados completos, e algumas imagens (como as HEIC) não têm pré-visualização.",
    motivo:
      "O ícone de mais segue o da caixa de texto (dec-25). Um contorno de foco encostado na borda azul se confundiria com a seleção. Os selos fazem parte das telas, que prevalecem sobre a biblioteca (dec-01). O nome do botão diz o que o selo mostra, para quem não vê a cor.",
    onde: "Thumbnail do Design System (UiThumbnail).",
    pagina: "guia-estilo-thumbnail",
    rever: "Se o design definir a interação do thumbnail.",
  },
  {
    id: "dec-34",
    titulo: "Cor e tamanho dos ícones",
    data: "dez/2026",
    figma:
      'A biblioteca tem 1.126 Bootstrap Icons de 24px em Cinza_M e uma biblioteca própria com logos (ORCID, Lattes, IIIF, Google e redes sociais), ícones do Arquigrafia e versões "ativas" com uma bolinha Laranja_M. Não há escala de tamanhos. Nas telas, os ícones soltos aparecem em Cinza_E (cerca de 2.100), Cinza_M (900), Off_white (550), Branco (420) e Preto (350), com tamanhos de 10 a 40px.',
    adotado:
      'O ícone (UiIcone) usa a cor do texto em volta (currentColor) e não tem cor própria: quem o usa decide. A referência das telas: Cinza_E nas ações sobre fundo claro, Cinza_M nos ícones de apoio, Preto junto de texto, Off_white ou Branco sobre fundo escuro ou laranja, Laranja_E no hover e no selecionado. Não há escala: cada componente declara o tamanho num token, e o padrão é 24px, o da biblioteca. A biblioteca própria também segue a cor do texto, menos o logo do Google, que mantém as cores da marca. As versões "ativas" viram uma marca que serve para qualquer ícone. Os logos de Facebook, WhatsApp, X, Instagram e LinkedIn são os do Bootstrap Icons, como no Figma.',
    circunstancia:
      "O site usa Bootstrap Icons em 75 arquivos, com 86 tamanhos declarados um a um, e 17 SVGs com a cor fixa no arquivo.",
    motivo:
      'A cor do ícone muda com o fundo e a função, e as telas variam por área: Cinza_M predomina em Perfil, Rede e Sobre; Cinza_E, em Coleções, Percursos e Imagem. Uma cor fixa no componente teria de ser sobrescrita quase sempre. O Google só aparece no botão "Continue com Google" do login, e as regras de marca do Google pedem o "G" colorido nesses botões. Os tamanhos das telas não formam uma escala.',
    onde: "Ícone do Design System (UiIcone).",
    pagina: "guia-estilo-icones",
    rever:
      "Se o design definir uma escala de tamanhos ou uma cor padrão para os ícones.",
  },
  {
    id: "dec-35",
    titulo: "Interação da curtida",
    data: "dez/2026",
    figma:
      "A curtida tem três estados: coração vazado em Cinza_M (padrão), coração preenchido em Laranja_C (hover) e preenchido em Laranja_E (pressionado). Nos comentários, a contagem fica ao lado, em 14px Preto, a 8px do coração.",
    adotado:
      'O hover pinta o contorno do coração vazado de Laranja_E; o preenchido fica só para o curtido, e nele o hover só muda o cursor. O botão tem alvo de 24px, o nome "Curtir" e o estado em aria-pressed; a contagem fica fora do botão, como texto. O foco é o contorno Laranja_E (dec-02). O inativo fica em Cinza_C, com o cursor de bloqueio (dec-27). Ao curtir, o coração dá um pulso (cresce até 130% e volta, em 250ms), e a contagem rola: quando sobe, o número novo entra por baixo; quando desce, por cima. Com o movimento reduzido, nada se move.',
    circunstancia:
      "Hoje os comentários mostram sempre o coração preenchido em Cinza_E, e o hover é igual ao curtido.",
    motivo:
      "O Laranja_C tem 1,8:1 sobre o branco: no hover, o coração quase some. O Laranja_E segue o hover dos ícones de ação (dec-25) e tem 5,4:1. Preencher o coração no hover o faria parecer curtido antes do clique. Com a contagem fora do botão, o leitor de tela anuncia o nome e o estado sem repetir o número a cada mudança. O Figma não define animação; o pulso confirma o clique no próprio coração, e o sentido da rolagem mostra se a contagem subiu ou desceu (escolha do projeto).",
    onde: "Curtida do Design System (UiCurtida).",
    pagina: "guia-estilo-icones",
    rever: "Se o design revisar o hover da curtida.",
  },
  {
    id: "dec-36",
    titulo: "Movimento do carregamento",
    data: "dez/2026",
    figma:
      "O carregamento é a marca do Arquigrafia em Azul_C, preenchida trecho a trecho em Azul_M, em 5 passos. O protótipo troca de passo a cada 200ms, sem transição. Não trata o movimento reduzido nem o leitor de tela.",
    adotado:
      'Os 5 passos seguem em ciclo de 1s, como no protótipo. Com o movimento reduzido no sistema, o ciclo para no passo 3. O componente (UiCarregando) é uma região de status com o texto "Carregando" escondido na tela, e o desenho é decorativo. Um passo fixo serve para um progresso conhecido. Os trechos acesos terminam onde o trilho termina: no arquivo do Figma, a ponta quadrada dos trechos acesos deixava o primeiro trecho 4px mais comprido nos passos 2 a 4.',
    circunstancia:
      "O site mostra o carregamento com spinners do Bootstrap e alguns anéis próprios. O Figma usa o carregamento da marca no envio de imagens.",
    motivo:
      "Quem pede menos movimento ao sistema não deve ver uma animação sem fim. Parado no passo 3, o desenho pela metade ainda indica que algo está em andamento, e o passo 5, completo, pareceria terminado. Sem o texto, o leitor de tela não saberia que a página está carregando. A marca não muda de forma de um passo para o outro, só de cor.",
    onde: "Carregamento do Design System (UiCarregando).",
    pagina: "guia-estilo-icones",
    rever: "Se o design definir o carregamento com movimento reduzido.",
  },
  {
    id: "dec-37",
    titulo: "Aparência e interação da aba de ícone",
    data: "dez/2026",
    figma:
      "A aba de ícone do LINA tem 36px no desktop e 28px no celular (ícone de 24 e 16), raio de 6px; selecionada em Laranja_E (ou Cinza_M, sem destaque) com ícone Branco, e não selecionada em Off_white com ícone Laranja_E ou Cinza_M. Nas telas do Interfaces, ela é o botão das barras de coleções, percursos e mapa: ação sem fundo com ícone Cinza_E; alternável desligado com fundo Cinza_C; ligado em Laranja_E com ícone Off_white; 36×32px com ícone de 24 no celular. Não define hover nem foco.",
    adotado:
      "A aba de ícone (UiAbaIcone) segue as telas: ação sem fundo, com ícone Cinza_E; alternável desligado com fundo Cinza_C e ícone Cinza_E; ligado com fundo Laranja_E e ícone Branco, anunciado com aria-pressed. Mede 36px com ícone de 24, no desktop e no celular. Só existe a versão com destaque. No hover, o ícone da ação fica Laranja_E; nos alternáveis, só o cursor muda. O foco é o contorno Laranja_E (dec-02), afastado 2px. O inativo fica sem fundo, com ícone Cinza_C e o cursor de bloqueio (dec-27).",
    circunstancia:
      "O site já usa essa aparência na barra das coleções (informações em Cinza_C ou Laranja_E) e no botão de 3D do mapa, com 40px e 38px.",
    motivo:
      "As telas prevalecem sobre a biblioteca (dec-01), e o projeto escolheu segui-las. No 3D do Explore, o ícone Off_white sobre o Cinza_C teria 2,3:1; o Cinza_E tem 5,5:1. O tamanho de 36px arredonda o 36×32 das telas do celular, desenhadas à mão, e dá um alvo maior. Nenhuma tela usa a versão sem destaque (como na dec-22). O Laranja_E sobre o Cinza_C teria 2,4:1 no hover.",
    onde: "Aba de ícone do Design System (UiAbaIcone).",
    pagina: "guia-estilo-abas",
    rever: "Se o design revisar a aba de ícone das barras.",
  },
  {
    id: "dec-38",
    titulo: "Interação do acordeon",
    data: "dez/2026",
    figma:
      'O acordeon tem cabeçalhos de 72px com linha Cinza_M em cima, título Medium 20px (16px no celular) em Preto e chevron de 24px em Cinza_M, para baixo fechado e para cima aberto. O conteúdo tem recuo de 48px no desktop. Um subnível tem cabeçalhos de 64px com título de 16px. A variante "Expandido" mostra todos os itens abertos ao mesmo tempo; no fechado, uma linha fecha a lista. Não define hover, foco nem animação.',
    adotado:
      "Vários itens podem ficar abertos ao mesmo tempo; um modo com um aberto por vez fica disponível. O cabeçalho é um título com um botão que anuncia se o item está aberto (aria-expanded) e qual conteúdo controla. No hover, o título e o chevron ficam Laranja_E. O foco é o contorno Laranja_E (dec-02), por dentro do cabeçalho. O chevron gira em 0,2s, sem giro com o movimento reduzido. Uma linha fecha a lista principal também quando o último item está aberto.",
    circunstancia:
      "O site tem um acordeon próprio na página do vocabulário controlado, com um item aberto por vez e um subnível.",
    motivo:
      "A variante do Figma mostra os itens abertos juntos, e quem lê pode comparar seções sem perder o que abriu. O hover segue o das abas (dec-09). Um contorno por fora vazaria das linhas que ocupam a largura toda. Sem a linha final, o último item aberto não teria fim visível.",
    onde: "Acordeon do Design System (UiAcordeon e UiAcordeonItem).",
    pagina: "guia-estilo-acordeon",
    rever: "Se o design definir a interação do acordeon.",
  },
];
