# 🎬 Movie Explorer App

Aplicação React Native com TypeScript que consome a API pública do The Movie Database (TMDB) para exibir informações sobre filmes populares, em cartaz e permitir pesquisa.

## 📱 Funcionalidades

- ✅ Lista de filmes populares, melhores avaliados, em cartaz e em breve
- ✅ Busca de filmes por nome
- ✅ Visualização detalhada de cada filme
- ✅ Navegação entre telas com React Navigation
- ✅ Interface moderna com React Native Paper
- ✅ TypeScript para segurança de tipos
- ✅ Arquitetura organizada e escalável
- ✅ Pull-to-refresh nas listas
- ✅ Tratamento de erros e loading states

## 🛠️ Tecnologias Utilizadas

- **React Native** - Framework para desenvolvimento mobile
- **TypeScript** - Tipagem estática
- **Expo** - Plataforma de desenvolvimento
- **React Navigation** - Navegação entre telas
- **React Native Paper** - Biblioteca de componentes UI (Material Design)
- **Axios** - Cliente HTTP para consumo de API
- **TMDB API** - API pública de filmes

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Expo CLI: `npm install -g expo-cli`
- Conta gratuita no TMDB para obter API Key

## 🔑 Configuração da API Key

1. Acesse [The Movie Database](https://www.themoviedb.org/)
2. Crie uma conta gratuita
3. Vá em Configurações → API → Criar → Developer
4. Copie sua API Key (v3 auth)
5. Abra o arquivo `src/config/api.config.ts`
6. Substitua `'SUA_CHAVE_API_AQUI'` pela sua chave real:

```typescript
export const API_CONFIG = {
  // ...
  API_KEY: 'sua_chave_aqui', // Cole sua chave aqui
  // ...
};
```

## 🚀 Como Executar

### 1. Instalar dependências

```bash
cd MovieExplorerApp
npm install
```

### 2. Configurar API Key

Edite o arquivo `src/config/api.config.ts` e adicione sua chave da API TMDB.

### 3. Iniciar o projeto

```bash
npm start
```

### 4. Executar em dispositivo/emulador

- **Android**: Pressione `a` no terminal ou escaneie o QR code com o app Expo Go
- **iOS**: Pressione `i` no terminal ou escaneie o QR code com o app Expo Go
- **Web**: Pressione `w` no terminal

## 📁 Estrutura do Projeto

```
MovieExplorerApp/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── MovieCard.tsx    # Card de exibição de filme
│   │   ├── LoadingSpinner.tsx
│   │   └── ErrorMessage.tsx
│   ├── screens/             # Telas do app
│   │   ├── HomeScreen.tsx   # Tela principal com categorias
│   │   ├── SearchScreen.tsx # Tela de busca
│   │   └── MovieDetailsScreen.tsx # Detalhes do filme
│   ├── services/            # Serviços de API
│   │   └── movieApi.service.ts
│   ├── types/               # Definições TypeScript
│   │   └── movie.types.ts
│   ├── config/              # Configurações
│   │   └── api.config.ts
│   └── navigation/          # Configuração de navegação
│       └── AppNavigator.tsx
├── App.tsx                  # Componente principal
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 Componentes Principais

### HomeScreen
- Exibe filmes em 4 categorias (Populares, Melhores, Em Cartaz, Em Breve)
- Navegação por abas usando SegmentedButtons
- Pull-to-refresh para atualizar dados
- Navegação para detalhes do filme

### SearchScreen
- Barra de busca para pesquisar filmes
- Busca acionada com mínimo de 3 caracteres
- Lista de resultados com os mesmos cards da Home
- Estados vazios informativos

### MovieDetailsScreen
- Imagem de backdrop e poster
- Informações completas: título, sinopse, nota, duração
- Gêneros, data de lançamento, orçamento e receita
- Lista de produtoras

### MovieCard
- Componente reutilizável para exibir filmes
- Exibe poster, título, sinopse e metadados
- Visual responsivo e interativo

## 🔧 Serviços e API

### movieApi.service.ts
Classe singleton que encapsula todas as chamadas à API TMDB:

```typescript
// Exemplos de uso
await movieApiService.getPopularMovies(page);
await movieApiService.searchMovies({ query: 'Avengers' });
await movieApiService.getMovieDetails(movieId);
```

Funcionalidades:
- Interceptor para tratamento de erros
- Timeout configurado
- Parâmetros padrão (API key, idioma)
- Métodos tipados com TypeScript

## 🎯 Features de Destaque

### 1. Arquitetura Limpa
- Separação clara de responsabilidades
- Services para lógica de negócio
- Components reutilizáveis
- Tipos TypeScript bem definidos

### 2. UX/UI
- Design Material Design com React Native Paper
- Loading states e error handling
- Pull-to-refresh
- Navegação fluida
- Feedback visual (ratings com cores)

### 3. TypeScript
- Tipos para todas as entidades
- Interfaces para props de componentes
- Type safety nas chamadas de API
- Autocompletar no desenvolvimento

### 4. Performance
- Lazy loading de imagens
- FlatList otimizada
- Debounce implícito na busca
- Singleton pattern no service

## 📱 Telas do Aplicativo

### 1. Home
- Segmented buttons para alternar categorias
- Lista com scroll infinito
- Pull-to-refresh
- Busca no header

### 2. Busca
- Searchbar com ícones
- Busca em tempo real
- Estados vazios informativos
- Mínimo de caracteres para buscar

### 3. Detalhes
- Layout rico com backdrop e poster
- Todas as informações do filme
- Chips para gêneros
- Cards com informações estruturadas

## 🔄 Fluxo de Dados

1. **Usuário abre o app** → HomeScreen carrega filmes populares
2. **Usuário seleciona categoria** → Nova requisição à API
3. **Usuário clica em um filme** → Navega para MovieDetailsScreen
4. **Tela de detalhes** → Faz requisição específica com ID do filme
5. **Usuário clica em buscar** → Abre SearchScreen
6. **Usuário digita** → Dispara busca após 3+ caracteres

## 🐛 Tratamento de Erros

- Try-catch em todas as chamadas de API
- Interceptor de erros no Axios
- Componente ErrorMessage reutilizável
- Botão "Tentar Novamente"
- Mensagens de erro amigáveis

## 🚦 Estados de Loading

- LoadingSpinner durante requisições
- Skeleton states (implementável)
- Pull-to-refresh sem bloquear UI
- Indicadores visuais em todas as ações assíncronas

## 📚 Recursos Adicionais

### API TMDB
- [Documentação oficial](https://developers.themoviedb.org/3)
- [Obter API Key](https://www.themoviedb.org/settings/api)
- Rate limit: 40 requisições por 10 segundos

### React Native Paper
- [Documentação](https://callstack.github.io/react-native-paper/)
- Componentes: Card, Chip, Button, Searchbar, etc.
- Theming customizável

### React Navigation
- [Documentação](https://reactnavigation.org/)
- Stack Navigator para navegação entre telas
- Tipagem forte com TypeScript

## 🎓 Conceitos Demonstrados

1. **Consumo de API REST** com Axios
2. **TypeScript** com React Native
3. **Navegação** entre telas
4. **Gerenciamento de estado** com useState/useEffect
5. **Componentização** e reutilização
6. **Material Design** com React Native Paper
7. **Tratamento de erros** e loading states
8. **Arquitetura escalável** e organizada
9. **Services pattern** para API
10. **Type safety** completo

## 📝 Melhorias Futuras

- [ ] Implementar Context API para estado global
- [ ] Adicionar favoritos com AsyncStorage
- [ ] Implementar infinite scroll (paginação)
- [ ] Adicionar filtros avançados
- [ ] Cache de requisições
- [ ] Animações com Reanimated
- [ ] Testes unitários e E2E
- [ ] Dark mode
- [ ] Localização (i18n)
- [ ] Detalhes de elenco e crew

## 📄 Licença

Este projeto é um exemplo educacional e está disponível para uso livre.

## 👨‍💻 Autor

Desenvolvido como exemplo de aplicação React Native com TypeScript consumindo API pública.

---

**Nota**: Não esqueça de adicionar sua API Key do TMDB no arquivo `src/config/api.config.ts` antes de executar o aplicativo!
