# AURIGA

Landing page cinematográfica para um supercarro fictício, construída como uma experiência guiada por scroll: câmera 3D coreografada, partículas, post-processing e um rail de telemetria como assinatura visual.

> **Nota sobre a marca:** o briefing original pedia identidade "Ferrari". Como Ferrari é marca registrada (nome, escudo e linhas da carroceria protegidos), o projeto foi construído com uma marca original — **AURIGA** — mantendo 100% da direção de arte, stack e timeline de scroll do briefing. O nome vive em uma única constante (`src/constants/content.ts`) e pode ser trocado em segundos. O carro 3D é uma silhueta estilizada/procedural, não a reprodução de nenhum modelo real — veja "Trocando o carro por um modelo real" abaixo.

---

## Stack

Next.js 16 (App Router + Turbopack) · React 19 · TypeScript 6 · Tailwind CSS v4 · React Three Fiber v9 · Three.js · drei · @react-three/postprocessing · GSAP + ScrollTrigger · Lenis · Framer Motion · Leva · fontes self-hosted via Fontsource (Unbounded, Manrope, JetBrains Mono).

O build foi validado de ponta a ponta neste ambiente: `tsc --noEmit`, `eslint .` e `next build` rodam limpos, e o servidor de produção (`next start`) foi testado servindo a página real.

---

## Passo a passo para rodar

**Pré-requisito:** Node.js 20 ou superior instalado ([nodejs.org](https://nodejs.org)). Para checar: `node -v` no terminal.

### 1. Extraia o zip e entre na pasta

```bash
unzip auriga.zip
cd auriga
```

### 2. Instale as dependências

```bash
npm install
```

Isso vai instalar tudo (Next.js, Three.js, R3F, GSAP, etc.) — leva ~1 minuto.

### 3. Rode em modo desenvolvimento

```bash
npm run dev
```

Abra **http://localhost:3000** no navegador. O hot-reload já funciona — qualquer alteração em `src/` atualiza a página automaticamente.

### 4. (Opcional) Gere o build de produção

```bash
npm run build
npm run start
```

Isso compila a versão otimizada (a mesma que rodaria em produção) e sobe em **http://localhost:3000**.

### Outros comandos úteis

| Comando | O que faz |
|---|---|
| `npm run lint` | roda o ESLint |
| `npx tsc --noEmit` | checa os tipos TypeScript sem gerar arquivos |

### Deploy

Funciona out-of-the-box na [Vercel](https://vercel.com) (é o mesmo time do Next.js — basta conectar o repositório). Qualquer outra plataforma que rode Next.js (Netlify, Railway, um VPS com Node) também serve.

---

## Estrutura do projeto

```
src/
  app/                  → layout.tsx (fontes + metadata/SEO), page.tsx (composição), globals.css (design tokens)
  components/
    three/              → tudo que roda dentro do <Canvas>: scene, camera-rig, car-model, lighting, particle-field, post-fx, ground
    ui/                 → navbar, cursor customizado, loader, button, telemetry-rail, skip-link
    sections/           → hero, performance, gallery, cta, footer
    providers/          → smooth-scroll (Lenis) e scroll-progress (contexto React <-> Canvas)
  hooks/                → use-lenis, use-scroll-progress, use-device-tier, use-reduced-motion, use-media-query
  animations/           → camera-path (interpolação de keyframes), variants (Framer Motion)
  constants/            → content.ts (TODA a copy + nome da marca), theme.ts (cores/fontes), scroll-milestones.ts (a timeline de câmera)
  lib/ + utils/         → helpers (cn, lerp, clamp, damp, PRNG seedado)
  types/                → tipos compartilhados
public/assets/          → models/ textures/ hdr/ audio/ (vazio de propósito — ver abaixo)
```

**Onde mexer primeiro:**
- Trocar textos/marca → `src/constants/content.ts`
- Trocar cores → `src/constants/theme.ts` (e o bloco `@theme` em `globals.css`, mantidos em sincronia manualmente)
- Ajustar a coreografia da câmera (os 8 momentos do scroll) → `src/constants/scroll-milestones.ts`

---

## O que está 100% implementado

- Timeline de scroll completa (0/10/20/35/50/65/80/100%) com câmera interpolada suavemente entre 8 keyframes
- Cena 3D: carro estilizado com material de pintura (clearcoat), 4 rodas com freio/spokes, faróis e lanternas com intensidade emissiva reagindo ao scroll, chão reflexivo, campo de partículas adaptativo
- Iluminação de 3 pontos (key/rim/fill) com tom "Blue Hour" + glow do motor sincronizado
- Post-processing: Bloom, Vignette, Chromatic Aberration sutil, Depth of Field (dispositivos de alta performance), Noise sutil
- Lenis + GSAP ScrollTrigger sincronizados; pin via `position: sticky` (mais robusto que pin via JS)
- Qualidade adaptativa por dispositivo (partículas, DPR, post-processing reduzidos em `low`/`medium`/`high`)
- `prefers-reduced-motion`: desliga o scroll-jacking inteiro e cai numa hero estática de 100vh
- Cursor customizado com hover magnético, loader com progresso real (`useProgress` do drei), navbar com blur ao scroll, botão com ripple
- Seções Performance (contadores animados), Galeria (tilt 3D no hover), CTA final
- SEO: Metadata API completa (OG, Twitter Card, robots), JSON-LD, `<html lang="pt-BR">`
- Acessibilidade: skip link, `:focus-visible` visível, contraste garantido por scrim atrás do texto, landmarks semânticos

## O que fica como próximo passo (documentado, não implementado)

O briefing original pede uma produção completa (semanas de trabalho de um time). O que faltou fica pronto para receber assets reais:

- **Modelo 3D real**: veja a seção abaixo
- **HDR de ambiente real**: hoje usa o preset `"night"` do drei (sem asset externo). Para um HDR licenciado: `<Environment files="/assets/hdr/seu-arquivo.hdr" />` em `src/components/three/scene.tsx`
- **Áudio ambiente**: a pasta `public/assets/audio/` está pronta; nenhum hook de áudio foi criado ainda para não assumir um arquivo que não existe
- **Compressão Draco/KTX2**: só faz sentido depois que houver um `.glb`/texturas reais para comprimir
- Micro-interações adicionais do briefing (text distortion, mais variações de hover) — a base (cursor magnético, ripple, tilt 3D) está pronta para estender

---

## Avisos que você pode ver no console (e por que são inofensivos)

- **`THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.`** — não vem do código do projeto. É o `@react-three/fiber` (confirmei direto no `node_modules`, é um `new THREE.Clock()` interno da biblioteca, na store do `Canvas`) que ainda usa a API antiga do Three.js internamente. A versão estável mais recente do R3F (9.6.1, a que está no projeto) ainda não migrou pra `THREE.Timer` — só existe isso corrigido numa canary (10.0.0-canary), que não é apropriada para produção. É só um aviso de depreciação, não quebra nada; some sozinho quando o R3F lançar uma versão estável com a migração feita.
- **Aviso de hydration mismatch citando `cz-shortcut-listen`** — esse atributo é injetado no `<body>` pela extensão **ColorZilla** (ou outra extensão parecida) antes do React hidratar a página; não tem relação com o código. Já corrigido com `suppressHydrationWarning` em `src/app/layout.tsx` (aplicado só no `<html>`/`<body>`, não mascara mismatches reais no resto da árvore).

---

## Trocando o carro por um modelo 3D real

O carro atual (`src/components/three/car-model.tsx`) é geometria procedural — não existe caminho para gerar um `.glb` fotorrealista via código, isso exige modelagem real. Para usar um modelo licenciado:

1. Coloque o arquivo em `public/assets/models/car.glb`
2. Em `car-model.tsx`, troque o conteúdo por:

```tsx
import { useGLTF } from "@react-three/drei";

export function CarModel() {
  const { scene } = useGLTF("/assets/models/car.glb");
  return <primitive object={scene} />;
}

useGLTF.preload("/assets/models/car.glb");
```

3. Reaproveite a lógica de `useScrollProgress()` do arquivo atual para animar intensidade de farol/lanterna, se o modelo tiver esses materiais nomeados.

**Fontes de modelos:** Sketchfab (filtre por licença CC/downloadable), TurboSquid, CGTrader — sempre confira a licença antes de usar comercialmente. Não usar assets ou fotos de marcas reais (Ferrari, Lamborghini etc.) sem autorização.
# projeto-caro
