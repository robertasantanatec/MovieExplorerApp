# 📱 Mockups Conceituais - Movie Explorer App

Este documento descreve visualmente como cada tela do aplicativo funciona e aparece.

---

## 🏠 Tela 1: Home Screen

```
┌─────────────────────────────────────┐
│  ← Movie Explorer          🔍       │  ← Appbar
├─────────────────────────────────────┤
│                                     │
│  [Populares][Melhores][Cartaz][Breve] ← SegmentedButtons
│                                     │
├─────────────────────────────────────┤
│  ┌───────────────────────────────┐ │
│  │  [IMG] │ The Matrix           │ │  ← MovieCard
│  │  Poster│ ★ 8.7  📅 Mar 1999  │ │
│  │  100x  │ Um hacker descobre   │ │
│  │  150px │ a verdade sobre...   │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  [IMG] │ Inception            │ │
│  │  Poster│ ★ 8.8  📅 Jul 2010  │ │
│  │        │ Um ladrão que rouba  │ │
│  │        │ segredos corporativos│ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  [IMG] │ Interstellar         │ │
│  │  Poster│ ★ 8.6  📅 Nov 2014  │ │
│  │        │ Uma equipe de        │ │
│  │        │ exploradores viaja...│ │
│  └───────────────────────────────┘ │
│                                     │
│          ↓ Scroll para mais ↓       │
└─────────────────────────────────────┘

Funcionalidades:
• Pull-to-refresh (puxar para baixo atualiza)
• Alternar categorias muda a lista
• Clicar em card abre detalhes
• Ícone 🔍 abre tela de busca
```

---

## 🔍 Tela 2: Search Screen

```
┌─────────────────────────────────────┐
│  ← Buscar Filmes                    │  ← Appbar
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │ 🔍 Digite o nome do filme...│   │  ← Searchbar
│  └─────────────────────────────┘   │
│                                     │
├─────────────────────────────────────┤
│  RESULTADOS PARA: "avengers"        │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  [IMG] │ Avengers: Endgame    │ │
│  │  Poster│ ★ 8.4  📅 Apr 2019  │ │
│  │        │ Após os eventos      │ │
│  │        │ devastadores de...   │ │
│  └───────────────────────────────┘ │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  [IMG] │ The Avengers         │ │
│  │  Poster│ ★ 7.7  📅 Mai 2012  │ │
│  │        │ Nick Fury da S.H.I... │ │
│  │        │                       │ │
│  └───────────────────────────────┘ │
│                                     │
│  Mostrando 15 resultados            │
│                                     │
└─────────────────────────────────────┘

Estados:
1. Vazio: "🔍 Buscar Filmes"
          "Digite pelo menos 3 caracteres"

2. Buscando: [Loading Spinner]
             "Buscando filmes..."

3. Sem resultados: "Nenhum resultado encontrado"
                   "Tente buscar com outros termos"

4. Com resultados: Lista de MovieCards
```

---

## 🎬 Tela 3: Movie Details Screen

```
┌─────────────────────────────────────┐
│  ← The Matrix                       │  ← Appbar
├─────────────────────────────────────┤
│                                     │
│  ┌───────────────────────────────┐ │
│  │                               │ │
│  │     [BACKDROP IMAGE]          │ │  ← Imagem de fundo
│  │     1200x675px                │ │
│  │                               │ │
│  └───────────────────────────────┘ │
│  ┌─────┐                           │
│  │[IMG]│  The Matrix               │  ← Poster + Info
│  │ 120 │  "Welcome to the Real World"
│  │ x   │  ⭐ 8.7 (15.234 votos)    │
│  │ 180 │                           │
│  └─────┘                           │
│                                     │
│  [Ficção][Ação][Aventura]          │  ← Chips de gênero
│                                     │
│  ┌───────────────────────────────┐ │
│  │ 📅 31 de março de 1999        │ │  ← Card de info
│  │ ⏰ 2h 16min                   │ │
│  │─────────────────────────────  │ │
│  │ 💰 Orçamento: $63.000.000     │ │
│  │ 📈 Receita: $467.222.728      │ │
│  └───────────────────────────────┘ │
│                                     │
│  Sinopse                            │
│  ────────────────────────────────  │
│  Thomas Anderson é um programador   │
│  que leva uma vida dupla: de dia    │
│  trabalha em uma empresa respeitável│
│  e à noite é um hacker...          │
│                                     │
│  Produtoras                         │
│  ────────────────────────────────  │
│  • Warner Bros. Pictures (US)       │
│  • Village Roadshow (US)            │
│  • Silver Pictures (US)             │
│                                     │
│          ↓ Scroll para mais ↓       │
└─────────────────────────────────────┘

Elementos visuais:
• Backdrop em destaque no topo
• Poster sobreposto (-50 margin top)
• Rating com estrela dourada
• Chips coloridos para gêneros
• Cards com elevação para informações
• Divisores entre seções
• Ícones para cada tipo de info
```

---

## 🎨 Elementos de UI Comuns

### MovieCard (usado em Home e Search)
```
┌───────────────────────────────────┐
│  ┌─────┐                          │
│  │     │  Título do Filme         │
│  │ 100 │  ★ 8.5  📅 Jan 2024     │
│  │  x  │                          │
│  │ 150 │  Descrição breve do filme│
│  │     │  que aparece aqui com    │
│  └─────┘  até 3 linhas...         │
└───────────────────────────────────┘

Propriedades:
• Imagem: 100x150px
• Título: 2 linhas max (ellipsis)
• Overview: 3 linhas max
• Rating com cor dinâmica:
  - Verde (≥8.0)
  - Laranja (6.0-7.9)
  - Vermelho (<6.0)
• Data formatada (pt-BR)
• TouchableOpacity para interação
```

### LoadingSpinner
```
┌─────────────────────────────────────┐
│                                     │
│                                     │
│              ⚙️                      │
│         [Spinner animado]           │
│                                     │
│         Carregando...               │
│                                     │
│                                     │
└─────────────────────────────────────┘

Uso:
• Durante fetch de dados
• Centro da tela
• ActivityIndicator do Paper
• Mensagem customizável
```

### ErrorMessage
```
┌─────────────────────────────────────┐
│                                     │
│               ⚠️                     │
│                                     │
│      Ops! Algo deu errado           │
│                                     │
│  Erro ao buscar dados da API.       │
│  Verifique sua conexão.             │
│                                     │
│      [🔄 Tentar Novamente]          │
│                                     │
└─────────────────────────────────────┘

Propriedades:
• Ícone de alerta grande
• Título em negrito
• Mensagem de erro clara
• Botão de retry (opcional)
• Cores: Vermelho para erro
```

---

## 🎯 Fluxo de Navegação Visual

```
┌─────────┐
│  Home   │───────┐
│ Screen  │       │
└────┬────┘       │ Pressiona 🔍
     │            ↓
     │      ┌─────────┐
     │      │ Search  │
     │      │ Screen  │
     │      └────┬────┘
     │           │
     │ Clica     │ Clica
     │ em Card   │ em Card
     │           │
     ↓           ↓
┌──────────────────┐
│  Movie Details   │
│     Screen       │
└──────────────────┘
     ↑
     │ Pressiona ←
     │ (volta)
```

---

## 📊 Cores e Tema

```
Tema Principal (Material Design):
├── Primary: #6200ee (Roxo)
├── Secondary: #03dac6 (Ciano)
├── Error: #f44336 (Vermelho)
├── Background: #f5f5f5 (Cinza claro)
└── Surface: #ffffff (Branco)

Cores de Rating:
├── Excelente (≥8.0): #4CAF50 (Verde)
├── Bom (6.0-7.9): #FF9800 (Laranja)
└── Regular (<6.0): #F44336 (Vermelho)

Tipografia (React Native Paper):
├── headlineSmall: Títulos grandes
├── titleLarge: Títulos médios
├── titleMedium: Subtítulos
├── bodyMedium: Texto normal
└── bodySmall: Texto pequeno/labels
```

---

## 🔄 Estados de Interação

### Pull-to-Refresh (Home)
```
Estado Normal:
[Lista de filmes]

Usuário puxa para baixo:
      ↓
[⚙️ Atualizando...]
      ↓
[Lista atualizada]
```

### Busca com Debounce (Search)
```
Usuário digita: "a" → [nada acontece]
Usuário digita: "av" → [nada acontece]
Usuário digita: "ave" → [🔍 Busca inicia]
      ↓
[⚙️ Buscando filmes...]
      ↓
[Resultados aparecem]
```

### Navegação entre Telas
```
Home → Details:
[Fade/Slide animation]
Duração: ~300ms

Details → Back:
[Slide back animation]
Duração: ~300ms
```

---

## 📱 Responsividade

O app se adapta a diferentes tamanhos de tela:

```
Pequeno (320px):
├── Cards compactos
├── Fonte ajustada
└── Imagens 80x120

Médio (375px - Padrão):
├── Cards normais
├── Fonte padrão
└── Imagens 100x150

Grande (414px+):
├── Cards maiores
├── Mais espaçamento
└── Imagens 120x180
```

---

## ✨ Animações e Transições

```
Entrada de Tela:
• Fade in + Slide from right
• Duração: 300ms
• Easing: ease-out

Card Press:
• Opacity: 1.0 → 0.7
• Duração: 100ms
• Feedback tátil

Loading:
• Spinner rotation contínua
• 360° em ~1 segundo

Chip Press:
• Scale: 1.0 → 0.95 → 1.0
• Duração: 150ms
```

---

Este é o design visual completo do Movie Explorer App! 🎨✨
