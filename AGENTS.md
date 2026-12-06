# AGENTS.md — Portal Bateria Zero (Iniciantes)

Este arquivo orienta agentes de IA e colaboradores que trabalham na manutenção, evolução e publicação do **Portal de Aprendizagem para Iniciantes em Bateria ("Bateria Zero")**.

---

## 1. Visão Geral do Projeto

- **Objetivo:** Ensinar bateria do zero para pessoas leigas, com linguagem simples, prática imediata no navegador e integração direta com 4 aplicativos de treino hospedados no GitHub Pages.
- **Repositório:** `https://github.com/welles-abreu/portal-bateria-iniciantes`
- **Página Pública (GitHub Pages):** `https://welles-abreu.github.io/portal-bateria-iniciantes/`
- **Idioma:** Português do Brasil (`pt-BR`), sempre acessível a iniciantes sem conhecimento prévio de teoria musical ou partitura.

---

## 2. Estrutura de Arquivos

```text
portal-bateria-iniciantes/
├── index.html                           # Estrutura do portal, menu de projetos, guia, infográfico e player de vídeo
├── styles.css                           # Estilos responsivos (tema estúdio escuro)
├── app.js                               # Bateria virtual (Web Audio API) + vídeo tutorial animado/narrado (Canvas)
├── assets/
│   └── infografico-portal-bateria.jpg   # Infográfico ilustrado (Portal, 4 Projetos, IA e Agentes)
└── AGENTS.md                            # Este arquivo de instruções para agentes
```

---

## 3. Projetos Integrados no Menu (`Projetos no GitHub`)

Os links do menu suspenso na barra superior e os botões **"Abrir App Online"** devem apontar diretamente para as páginas públicas no GitHub Pages:

1. **DrumPad Academy (Rudimentos):**
   - App: `https://welles-abreu.github.io/BateriaRudimentos/`
   - Repo: `https://github.com/welles-abreu/BateriaRudimentos`
2. **Treinador de Bateria: Viradas (DrumFill Academy):**
   - App: `https://welles-abreu.github.io/BateriaViradas/`
   - Repo: `https://github.com/welles-abreu/BateriaViradas`
3. **Treinador de Bateria Rock (DrumAcademy Pro):**
   - App: `https://welles-abreu.github.io/BateriaRock/`
   - Repo: `https://github.com/welles-abreu/BateriaRock`
4. **Faith No More — Epic (Epic Drum Trainer Studio):**
   - App: `https://welles-abreu.github.io/epic-drum-trainer/`
   - Repo: `https://github.com/welles-abreu/epic-drum-trainer`

---

## 4. Arquitetura Técnica e Convenções

- **Zero dependências de build:** HTML, CSS e JavaScript puros. Deve funcionar ao abrir diretamente no GitHub Pages sem etapa de compilação.
- **Áudio no Navegador:** Toda síntese de bateria (bumbo, caixa, chimbal, tons, surdo e pratos) e levada automática `1-2-3-4` usa exclusivamente `Web Audio API` em `app.js`, sem depender de arquivos MP3 externos.
- **Vídeo Tutorial Interativo:** Renderizado em `<canvas id="tutorialCanvas">` (`1280x720`) com 6 capítulos, legendas em português, narração opcional via `window.speechSynthesis` (`pt-BR`), efeitos de bateria e exportação `.webm` via `MediaRecorder` + `canvas.captureStream()`.

---

## 5. Regras para Agentes de IA

1. **Linguagem para Leigos:** Nunca introduzir jargões musicais (ex.: *semicolcheia, paradiddle, groove, ghost note*) sem explicar imediatamente em português simples.
2. **Integridade dos Links:** Sempre que editar o menu ou a seção `#projetos-github`, preservar os links públicos (`welles-abreu.github.io/...`) e verificar se respondem HTTP 200.
3. **Sincronização com o Infográfico e Vídeo:** Ao adicionar novos projetos ou módulos ao portal, atualizar também a tabela do infográfico em `index.html` e os capítulos em `app.js`.
4. **Publicação no GitHub:** Caso `git` não esteja disponível no ambiente local, utilizar a GitHub CLI (`gh api /repos/welles-abreu/portal-bateria-iniciantes/contents/<arquivo> -X PUT`) com JSON codificado em UTF-8 **sem BOM**.
