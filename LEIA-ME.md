# Fazendinha do Emanuel

Página de organização da festa.

## Como publicar no GitHub Pages
1. Crie um repositório público (ex.: `fazendinha-do-emanuel`).
2. Clique em **Add file → Upload files** e arraste o `index.html` e a pasta `img` inteiros.
3. Vá em **Settings → Pages**, em "Branch" escolha `main` e a pasta `/ (root)`, e salve.
4. Em 1 ou 2 minutos o link aparece: `https://SEU-USUARIO.github.io/fazendinha-do-emanuel/`

## Como preencher data, horário e local
Abra o `index.html` (pode ser no próprio GitHub, no ícone de lápis) e procure por `const FESTA`:

    const FESTA = {
      data: "2027-02-20",      // AAAA-MM-DD
      horario: "16:00",
      local: "Chácara Exemplo, Augustinópolis",
      mapa: "https://maps.app.goo.gl/...",   // opcional
      idade: "1 aninho"         // texto da faixa sobre a foto
    };

Com a data preenchida aparecem a contagem regressiva e o botão "Salvar na agenda".
As quantidades, os responsáveis e os checklists ficam logo abaixo, nas listas `CARDAPIO`, `LEMBRANCINHAS`, `DECOR`, `CHECKLISTS`, `PESSOAS` etc.
