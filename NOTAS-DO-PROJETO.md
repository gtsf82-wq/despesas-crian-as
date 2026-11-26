# Despesas das crianças: notas do projeto

Aplicação para registar as despesas de três crianças, com o mesmo estilo e a mesma estrutura da app Compras. Tudo está num só ficheiro, `index.html` (HTML, CSS e JavaScript, sem bibliotecas para a aplicação em si). Os dados ficam no `localStorage` do navegador, na chave `criancas-v1`, e os anexos no `IndexedDB`.

## Como usar o ficheiro
- Põe `index.html` num alojamento com HTTPS (por exemplo GitHub Pages) e abre-o no Safari. Para instalar no iPhone, usa Partilhar, Adicionar ao Ecrã Principal.
- A versão instalável completa (manifest, service worker e ícones) está nesta pasta. O passo a passo para o GitHub está no `README.md`.
- O guia de utilização está dentro da aplicação (Configurações, separador Ajuda).

## Ecrãs
- **Início:** título "Despesas" com o ano; card azul "Adicionar despesas" (Novo registo, legenda e botão +); título "Este mês" e card tripartido com o total de cada criança (toque abre as Despesas filtradas); gráfico "Total por mês" com uma cor pastel por mês. Faixa de 4 meses com rolagem infinita; toque prolongado no ano abre a janela de anos (2020 a 2041).
- **Despesas:** lista do mês, filtro Todas, Laura, Matilde e António, total, edição ao tocar, eliminação com dois toques.
- **Resumo:** faixa de anos, total do ano, Por mês, Por criança, Por categoria, Por estado.
- **Dashboard:** filtros de ano e criança; cartões Total pago, Média mensal, Registos pagos e Em falta (vermelho); Total por mês, Despesa por categoria (empilhado) e Top categorias.
- **Configurações:** separadores Geral e Ajuda. Geral: nomes das crianças, Aspeto (Claro, Escuro, Escuro puro), Transparência (régua 0 a 100 com marcas, por defeito 25), Exportar (PDF, EXCEL, HTML) e apagar despesas. Ajuda: guia em secções com exportação em PDF.
- **Painel Nova despesa / Editar despesa:** card azul com título, legenda e X; card grande com os campos: Valor (máscara de moeda), Data (calendário próprio), Criança, Categoria, Via de pagamento, Nota, Anexar documentos e Estado; botões Guardar e Cancelar.

## Funcionalidades
- Valor com máscara de moeda: só algarismos, preenchido da direita para a esquerda (1250 fica 12,50); cada toque em apagar retira um algarismo.
- Janelas próprias, com fundo desfocado e destaque, para Criança, Categoria, Via de pagamento, Data (calendário), Anexar documentos, Ano (toque prolongado) e Escolher ano.
- Anexos (fotografias, câmara, ficheiros) guardados no IndexedDB; a despesa guarda só o nome, o tamanho e o tipo.
- Guardar mantém o painel aberto e limpa valor, categoria, nota e anexos (mantém data, criança, via e estado).
- Estados: Pago, Por pagar e Não pago. O Dashboard só conta as despesas Pagas; as restantes entram em "Em falta".
- Exportação do Dashboard: PDF (jsPDF, com os gráficos como imagens), Excel (ExcelJS, com tabelas e imagens dos gráficos) e HTML (o Dashboard completo). Abre a folha de partilha do iPhone para escolher onde guardar. Nome sugerido: "Despesas Laura 2026".
- Texto não selecionável nem copiável, exceto nos campos de escrita.
- Ícone claro e escuro (muda com o tema no momento de adicionar ao ecrã principal).

## Dados (`S`, guardado em `localStorage`)
```
S = {
  kids: [{ n: nome, c: cor pastel }],            // 3 crianças
  items: [{ id, d: "AAAA-MM-DD", k: criança 0-2 (3 = todas, só despesas antigas),
            c: índice da categoria, a: valor, t: nota,
            s: estado 0 Pago | 1 Por pagar | 2 Não pago,
            v: via 0 Transferência Bancária | 1 Espécie | 2 MBWAY,
            f: [{ id, n, sz, ty }] }],            // anexos (ficheiros no IndexedDB)
  theme: "light|dark|black", view: "home|list|res|dash|set",
  m: "AAAA-MM",   // mês em vista        yr: ano do Resumo e do Dashboard
  f: filtro de criança nas Despesas       df: filtro de criança no Dashboard
  lk: última criança usada     op: transparência 0-100     stab: "g|h" (Configurações)
  cv: versão das categorias (para migrar índices)
}
```
Categorias (por ordem; os índices ficam guardados nas despesas): Pensão de Alimentos, Educação, Roupa e calçado, Natação e Ginásio, Aula de Música, Prolongamento Horário, Refeições Escolares, Consulta Médica, Medicamentos, Materiais Escolares, Outros. Se mudares a ordem ou removeres categorias, é preciso migrar as despesas (ver `S.cv`).

## Estrutura do código (funções principais)
- `render()` desenha o ecrã (`rHome`, `rList`, `rRes`, `rDash`, `rSet` com `rSetG` e `rHelp`) e a barra de baixo; `setIc()` troca o ícone conforme o tema.
- `mnav()` desenha a faixa dos meses, `yl()` o título com o ano e `yrBar()` a faixa de anos. Os eventos de rolagem e o toque prolongado estão perto do fim do ficheiro.
- `openSheet()` abre o painel de despesa e `saveItem()` guarda. `rsel()`, `openPick()`, `openCal()`/`rCal()`, `openAtt()`, `openYears()` tratam das janelas de escolha.
- `rAt()`, `openAt()` e as funções `fput`, `fget` e `fdel` tratam dos anexos no IndexedDB.
- `kt()`, `sh()` e `sum()` fazem os totais; `dd()` prepara os dados do Dashboard.
- Exportação: `chartSvgs()` e `chartImgs()` convertem os gráficos em imagens; `expPdf2()`, `expXls2()` e `expHtml()` criam os ficheiros; `doExp()` e `dlSave()` guardam; `expHelp()` exporta o guia (`HELP` guarda o texto do guia).

## Decisões de design
- Azul `#3F7FC8` (variáveis `--g`, `--g1`, `--g2`), cartões muito arredondados, títulos grandes e estilo semelhante ao da app Compras.
- Cores pastel por criança e por mês; estados com verde, amarelo e vermelho só nas listas e gráficos, não nos botões do painel.
- Efeito de vidro (Liquid Glass) controlado pela variável `--gl` (transparência).
- Dados só no aparelho; sem contas, sem servidor, sem análise de utilização.

## Para continuar com o Claude
Anexa `index.html` e estas notas e escreve, por exemplo:
> "Este é o ficheiro da minha app Despesas das crianças e as notas do projeto. Mantém o estilo e a estrutura. Quero acrescentar [o que queres]."

## Ideias por fazer
- Cópia de segurança e restauro dos dados em JSON (hoje só existem no aparelho).
- Despesas recorrentes (por exemplo a pensão de alimentos todos os meses).
- Filtro por estado na lista de Despesas e lembrete das despesas Por pagar.
- Categorias personalizáveis e nomes das crianças com mais de três crianças.
- Gráficos editáveis no Excel (hoje são imagens).
