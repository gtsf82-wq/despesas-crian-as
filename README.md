# Despesas das crianças

Aplicação web para registar e acompanhar as despesas das crianças: pensão de alimentos, educação, saúde, atividades e outras. Funciona no iPhone como uma aplicação instalada (PWA), sem conta e sem servidor. Os dados ficam guardados apenas no aparelho.

## O que tem

- **Início:** card "Adicionar despesas", card "Este mês" com o total de cada criança e gráfico "Total por mês".
- **Despesas:** lista do mês com filtro por criança, edição e eliminação.
- **Resumo:** totais do ano por mês, criança, categoria e estado de pagamento.
- **Dashboard:** indicadores e gráficos do ano, com exportação em PDF, Excel e HTML.
- **Configurações:** nomes das crianças, aspeto (claro, escuro, escuro puro), transparência, exportação, **Ajuda** (guia completo de utilização) e apagar dados.

## Ficheiros

```
despesas-web-app/
├── index.html              a aplicação inteira (HTML, CSS e JavaScript)
├── manifest.webmanifest    nome, cores e ícones para instalar no ecrã principal
├── sw.js                   service worker: deixa a aplicação abrir sem internet
├── .nojekyll               diz ao GitHub Pages para publicar os ficheiros como estão
├── icons/                  ícones claro e escuro (192, 512, 180 e 64 píxeis)
├── README.md               este ficheiro
└── NOTAS-DO-PROJETO.md     notas técnicas para continuar o desenvolvimento
```

## Publicar no GitHub Pages

1. Entra em [github.com](https://github.com) e cria um repositório novo (**New repository**), por exemplo com o nome `despesas-criancas`.
2. Carrega os ficheiros: no repositório, **Add file** → **Upload files** e arrasta **o conteúdo** da pasta (o `index.html`, o `manifest.webmanifest`, o `sw.js`, a pasta `icons` e os restantes). Confirma com **Commit changes**.
3. Vai a **Settings** → **Pages**. Em **Source** escolhe **Deploy from a branch**, depois a branch **main** e a pasta **/ (root)**, e carrega em **Save**.
4. Espera um ou dois minutos. O endereço aparece no topo da página, no formato `https://O-TEU-UTILIZADOR.github.io/despesas-criancas/`.

> **Privacidade:** o código não contém despesas nem nomes de pessoas. Tudo o que escreves na app fica só no teu aparelho, por isso o repositório pode ser público ou privado.

### Com o Git no terminal (opcional)

```bash
cd despesas-web-app
git init
git add .
git commit -m "Despesas das crianças"
git branch -M main
git remote add origin https://github.com/O-TEU-UTILIZADOR/despesas-criancas.git
git push -u origin main
```

Depois faz o passo 3 acima (Settings → Pages).

## Instalar no iPhone

1. Abre o endereço da aplicação no **Safari**.
2. Toca em **Partilhar** (o quadrado com a seta) e escolhe **Adicionar ao Ecrã Principal**.
3. Deixa ligada a opção **Abrir como app Web** e toca em **Adicionar**.

O iPhone lê o ícone no momento em que adicionas a aplicação. Escolhe o tema (claro ou escuro) antes. Para mudar o ícone mais tarde, apaga a aplicação do ecrã principal e adiciona-a outra vez.

Os dados do Safari e os da aplicação instalada são **separados**. Regista as despesas sempre no mesmo sítio, de preferência na aplicação do ecrã principal.

## Atualizar a aplicação

1. No repositório, abre o ficheiro que queres mudar (por exemplo o `index.html`) e substitui-o com **Upload files**, ou edita-o diretamente.
2. Faz **Commit changes**. O GitHub Pages publica a nova versão em um ou dois minutos.
3. A aplicação vai buscar sempre a versão mais recente quando há internet. Se alguma alteração não aparecer, aumenta o número da versão no `sw.js` (a constante `V`, por exemplo de `despesas-v1` para `despesas-v2`).

## Dados e cópia de segurança

- As despesas ficam no `localStorage` do aparelho (chave `criancas-v1`) e os anexos no `IndexedDB` (base `criancas-files`). **Não há servidor nem cópia de segurança automática.**
- Se apagares os dados do Safari ou do site, as despesas perdem-se.
- Para guardar uma cópia, exporta o **Excel** nas Configurações: tem uma folha com todas as despesas.

## Bibliotecas externas

Só são descarregadas quando exportas (precisam de internet na primeira vez, e depois ficam guardadas no aparelho):

- jsPDF 2.5.1, para o PDF: `https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js`
- ExcelJS 4.4.0, para o Excel: `https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js`

O resto da aplicação não usa bibliotecas.
