# Projeto LIAC — Site institucional

Site estático (HTML/CSS/JS puro, sem build) do **Projeto LIAC — Plataforma Extensionista de Soluções Computacionais e Transformação Digital**, ação de extensão da UNEMAT (código PJ305-2026) vinculada ao PIXEL — Laboratório de Inovação em Inteligência Artificial e Computação Aplicada.

Todo o conteúdo é baseado nos materiais oficiais do projeto, incluídos neste repositório:

- `projeto_liac.pdf` — proposta cadastrada no SIGAA/UNEMAT
- `apresentacao_liac.pdf` — apresentação executiva
- `mapamental_liac.png` — mapa mental das atividades

## Estrutura

```
index.html                 página principal com todas as seções
projetos.html              Projetos LIAC: produções dos estudantes (conteúdo de
                           Elen Carla Abreu dos Santos; para incluir um projeto,
                           edite a lista PROJETOS no fim do arquivo)
proposta-ace.html          formulário de Proposta Individual de ACE
assets/css/style.css       design system (mesma identidade da página do professor:
                           verde #1e4d38, dourado, fonte do sistema, modo escuro)
assets/css/projetos.css    estilos específicos da página Projetos LIAC
assets/js/main.js          navegação, menu mobile, animações de entrada
assets/img/projetos/       fotos dos estudantes e imagens dos projetos
assets/img/favicon.svg     ícone do site
```

Não há passo de build: é só HTML/CSS/JS servido diretamente.

## Rodar localmente

Qualquer servidor estático funciona, por exemplo:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie este diretório para ele (branch `main`).
2. No GitHub, vá em **Settings → Pages**.
3. Em "Build and deployment", selecione **Deploy from a branch**, branch `main`, pasta `/ (root)`.
4. Salve. O site ficará disponível em `https://<seu-usuário>.github.io/<repositório>/`.

Não é necessário Jekyll nem configuração adicional — o repositório já está pronto para ser servido a partir da raiz.
