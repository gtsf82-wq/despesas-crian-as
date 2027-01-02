# Histórico de versões

## Versão 1.0.17
- O título principal fica um pouco mais baixo e o resto do ecrã Início ajusta-se para continuar a caber sem scroll.

## Versão 1.0.16
- A barra de menu inferior fica mais baixa no ecrã.

## Versão 1.0.15
- **Pré-visualização de ficheiros:** os anexos abrem numa janela dentro da app (sem sair dela), com Fechar e Guardar. PDF com todas as páginas, imagens com zoom por toque, vídeo, áudio e texto. Outros tipos mostram um aviso e podem ser guardados.

## Versão 1.0.14
- **Correção:** a barra inferior já não fica a flutuar depois de escrever. Enquanto um campo de texto está ativo (teclado aberto) a barra fica escondida e, ao fechar o teclado, a página volta à posição normal.
- Ao escolher "Outros" na categoria, as restantes categorias escondem-se e fica só a caixa de texto com o OK, para o teclado não tapar a janela.

## Versão 1.0.13
- **Exportar:** no popup de exportação, a lista de meses passa a ter a opção "Todos os meses" (por defeito), que exporta o ano inteiro.

## Versão 1.0.12
- **Categoria "Outros":** ao escolher "Outros" na janela de categoria, o botão transforma-se numa caixa de texto onde escreves a categoria pretendida (confirmas com OK ou Enter). O nome aparece na lista de despesas e no Excel; os totais e gráficos continuam a agrupar em "Outros".

## Versão 1.0.11
- **Gráfico de percentagem:** anéis em 2 linhas, ajustados ao cartão (também no PDF exportado).
- No Resumo e no Dashboard o gráfico é anual ("Participação no total anual"), com o ano e a criança escolhidos. Em Despesas continua mensal.

## Versão 1.0.10
- **Gráfico de percentagem** (Início/Despesas, Resumo e Dashboard): anéis com a participação de cada categoria, numa só fila, centrados e ajustados ao cartão. Seguem a criança e o mês escolhidos (ou o ano, com o título "Participação no total anual").
- A escolha de criança passa a ser comum a Despesas, Dashboard e Início.
- O gráfico também vai nos PDF, Excel e HTML exportados.

## Versão 1.0.9
- A secção **Notificações** (Configurações) aparece fechada e abre ao tocar no título.

## Versão 1.0.8
- **Notificações** (Configurações): lembrete mensal, despesas por pagar, lembrete para registar despesas (dia da semana) e relatório anual, com hora à escolha. Botões Ativar notificações e Enviar teste.
- **Lembretes no Calendário:** gera um ficheiro .ics para o Calendário do iPhone avisar à hora certa, mesmo com a app fechada.
- Os avisos da app aparecem quando a app é aberta ou volta ao primeiro plano (iOS 16.4 ou superior, app instalada no ecrã principal).
- Código das notificações em `nf.js`. Guia da Ajuda atualizado.

## Versão 1.0.7
- **Barra inferior inteligente:** esconde-se quando fazes scroll para baixo e volta a aparecer quando fazes scroll para cima (também no topo, no fim da página e ao tocar num separador).
- O cartão **Arquivo de anexos** passou para o fim da página Despesas.

## Versão 1.0.6
- **Arquivo de anexos** (ecrã Despesas): todos os anexos ficam organizados automaticamente por criança, ano, mês e categoria da despesa (por exemplo Criança 1, 2026, janeiro, Pensão de Alimentos). Os ficheiros mantêm o nome com que foram anexados; dá para os ver (imagens), abrir e guardar.
- Guia da Ajuda atualizado.

## Versão 1.0.5
- **Exportar:** ao tocar em PDF, EXCEL ou HTML, a app pede o beneficiário (Todas ou uma criança) e a data (dia, mês e ano). Dia e mês são opcionais; sem eles, exporta o ano inteiro.
- Os ficheiros exportados (e os dados embutidos para importar) levam só as despesas escolhidas, e o nome inclui a data, por exemplo `Despesas Criança 1 03-2026`.
- Guia da Ajuda atualizado.

## Versão 1.0.4
- **Ícone novo:** ícone azul no modo claro e vermelho nos modos escuro e escuro puro. Ficheiros em `icons/` substituídos.
- O ícone da app já instalada no ecrã principal só muda se a app for adicionada de novo (o iPhone lê o ícone nesse momento).

## Versão 1.0.3
Alterações desde a versão 1.0.1:

- **Importar** (Configurações): importação de despesas a partir de PDF, Excel e HTML exportados pela app, sem duplicar o que já existe.
- **Exportações com dados:** o PDF, o Excel e o HTML passam a levar as despesas do ano e da criança escolhidos, para se poderem importar.
- **Modelo de importação:** o Excel pode ser preenchido à mão (ficheiro `Modelo-importacao-despesas.xlsx`). A leitura aceita datas como 15/11/2026, valores com vírgula e nomes sem acentos. "Criança 1", "Criança 2" e "Criança 3" valem para a 1.ª, 2.ª e 3.ª criança.
- **Configurações:** mais espaço abaixo do título, página compactada para caber no ecrã, legendas de Transparência e Exportar removidas e botão "Apagar todas as despesas" removido.
- **Resumo e Dashboard:** o gráfico "Total por mês" usa uma cor pastel por mês, igual à do Início.
- **Dashboard:** informação dos cartões Total pago, Média mensal, Registos pagos e Em falta centrada.

## Versão 1.0.1
- Texto "Versão" e "Desenvolvedor" no fim das Configurações, em negrito e azul.
- Ícone novo (claro e escuro).
