# GC Blocos de Concreto — Pacote de Marca + Site

Análise completa, identidade visual e site institucional one-page para a **GC Blocos de Concreto** (G C Indústria Comércio Artefatos de Cimentos), Osasco/SP.

## 📁 Estrutura

```
GC-Blocos-Demo/
├── BRAND_GUIDE.md        ← Manual de identidade visual completo
├── README.md             ← Este arquivo
├── index.html            ← Site institucional (one-page)
├── styles.css            ← Estilos (design system completo)
├── script.js             ← Interações (form, scroll, mobile menu)
└── assets/
    ├── logo.svg          ← Logo principal (horizontal, colorido)
    ├── logo-icon.svg     ← Ícone quadrado (avatar / favicon)
    └── logo-mono.svg     ← Versão monocromática (P&B)
```

## 🎨 Identidade Visual

| Item | Valor |
|------|-------|
| Cor Primária | `#F5B82E` (Amarelo Construção) |
| Cor Secundária | `#1A1A1A` (Concreto Escuro) |
| Tipo Display | Anton (Google Fonts) |
| Tipo Body | Inter (Google Fonts) |
| Slogan | *A base sólida da sua obra.* |

Detalhes completos no `BRAND_GUIDE.md`.

## 🖥️ Como rodar o site localmente

Já configurado em `.claude/launch.json` como **"GC Blocos Preview"** na porta `5190`.

```bash
# Via Claude Code preview tool
preview_start "GC Blocos Preview"

# Ou direto no terminal
npx serve "/Users/danielvieira/Documents/Obsidian Vault/Sites/GC-Blocos-Demo" -l 5190
```

Abrir: `http://localhost:5190`

## 📐 Site — Estrutura

1. **Header sticky** — logo + nav + CTA WhatsApp
2. **Hero** — headline, sub, dois CTAs, stats (+20 anos, 8 linhas, 24h)
3. **Sobre** — autoridade local + 4 cards de credibilidade
4. **Produtos** — grid de 8 produtos (blocos, pisos, canaletas, guias)
5. **Diferenciais** — 4 motivos pra comprar direto da fábrica
6. **Aplicações** — 4 verticais (residencial, edifícios, industrial, pavimentação)
7. **Localização** — endereço + mapa Google embed
8. **Contato** — formulário que envia direto para WhatsApp
9. **Footer** — 4 colunas com institucional + contato

## ⚡ Customização rápida

**Trocar telefone WhatsApp:** procure `5511000000000` em `index.html` e `script.js` (substitua pelo número real).

**Trocar email:** procure `contato@gcblocos.com.br`.

**Trocar mapa:** o iframe atual aponta para o endereço correto da fábrica. Para atualizar, gere novo embed em google.com/maps.

## ✅ Checklist antes de publicar

- [ ] Substituir número WhatsApp `(11) 0000-0000` pelo real
- [ ] Substituir email `contato@gcblocos.com.br`
- [ ] Adicionar fotos reais da fábrica e dos produtos (backgrounds das aplicações hoje são gradientes simulados)
- [ ] Registrar domínio `gcblocos.com.br`
- [ ] Configurar Google Analytics / Meta Pixel se for fazer tráfego pago
- [ ] Adicionar política de privacidade (LGPD) no footer
- [ ] Comprimir SVGs com `svgo` se necessário
- [ ] Testar formulário em produção
- [ ] Submeter ao Google Search Console

## 🛠️ Stack técnica

- **HTML5 semântico** — sem framework
- **CSS3** — variáveis CSS, grid, flexbox
- **JS Vanilla** — sem dependências externas
- **Google Fonts** — Anton + Inter via CDN
- **SVG** — todos os ícones e logos
- **Responsivo** — breakpoints 1024px / 768px / 480px

## 📊 Dados da empresa pesquisados

| Campo | Valor |
|-------|-------|
| Razão Social | G C Indústria Comércio Artefatos de Cimentos |
| Nome Fantasia | GC Blocos de Concreto |
| Endereço | Av. Marechal João Batista Mascarenhas de Moraes, 2020 |
| Bairro | Jardim Padroeira / São Pedro |
| Cidade/UF | Osasco/SP |
| CEP | 06172-280 |
| Atividade | Fabricação e comércio de artefatos de cimento |
| Concorrência | Verobloco, Quitaúna, Neobloco, CimentPav, JB Blocos, Bloco de Ouro, Sinis |

---

**Criado em:** Maio 2026
**Versão:** 1.0
