# 🔧 Guia de Troubleshooting - Movie Explorer App

## 🚨 Problemas Comuns e Soluções

---

## 1️⃣ Erros de API Key

### ❌ Erro: "Invalid API key"
```
Erro na API: 401 - Invalid API key: You must be granted a valid key.
```

**Causas:**
- API Key não configurada
- API Key inválida ou expirada
- Espaços antes/depois da key
- Key copiada incorretamente

**Soluções:**
```typescript
// ✅ CORRETO - src/config/api.config.ts
export const API_CONFIG = {
  API_KEY: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6', // Sem espaços, sem aspas extras
};

// ❌ ERRADO
export const API_CONFIG = {
  API_KEY: ' a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6 ', // Tem espaços
  API_KEY: '"a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"', // Aspas duplas extras
  API_KEY: 'SUA_CHAVE_API_AQUI', // Não substituiu
};
```

**Passo a passo para verificar:**
1. Abra: `src/config/api.config.ts`
2. Verifique se a key foi substituída
3. Cole a key novamente diretamente do TMDB
4. Salve o arquivo
5. Pare o servidor (Ctrl+C) e inicie novamente: `npm start`

---

## 2️⃣ Erros de Instalação

### ❌ Erro: "Cannot find module"
```
Error: Cannot find module 'react-native-paper'
```

**Solução 1: Reinstalar dependências**
```bash
# Deletar node_modules e package-lock
rm -rf node_modules package-lock.json

# Reinstalar
npm install
```

**Solução 2: Limpar cache do npm**
```bash
npm cache clean --force
npm install
```

**Solução 3: Verificar versão do Node**
```bash
node --version  # Deve ser 14.0.0 ou superior
```

---

### ❌ Erro: "EACCES: permission denied"
```
Error: EACCES: permission denied, mkdir '/usr/local/lib/node_modules'
```

**Solução:**
```bash
# Usar sudo apenas se necessário (não recomendado)
sudo npm install -g expo-cli

# OU configurar npm para não precisar sudo
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
export PATH=~/.npm-global/bin:$PATH
source ~/.profile
npm install -g expo-cli
```

---

## 3️⃣ Erros do Expo

### ❌ Erro: "Expo CLI not found"
```
Command 'expo' not found
```

**Solução:**
```bash
# Instalar Expo CLI globalmente
npm install -g expo-cli

# Verificar instalação
expo --version
```

---

### ❌ Erro: "Unable to resolve module"
```
Unable to resolve module @react-navigation/native
```

**Solução:**
```bash
# Limpar cache do Metro bundler
expo start -c

# Se não funcionar, reinstalar
npm install
```

---

### ❌ Erro: "Network response timed out"
```
Network response timed out
```

**Soluções:**
1. Verificar conexão com internet
2. Desabilitar VPN
3. Tentar modo tunnel:
```bash
expo start --tunnel
```
4. Verificar firewall
5. Usar rede diferente (dados móveis, por exemplo)

---

## 4️⃣ Erros de Conexão com Dispositivo

### ❌ QR Code não funciona

**Soluções:**
1. Certifique-se de estar na mesma rede Wi-Fi
2. Use o modo tunnel:
```bash
expo start --tunnel
```
3. Digite o URL manualmente no Expo Go
4. Reinicie o roteador
5. Tente com dados móveis (hotspot)

---

### ❌ App fica em "Building JavaScript bundle"

**Soluções:**
```bash
# 1. Limpar cache
expo start -c

# 2. Se não funcionar, watchman (macOS/Linux)
watchman watch-del-all

# 3. Reinstalar node_modules
rm -rf node_modules package-lock.json
npm install
```

---

## 5️⃣ Erros de Imagens

### ❌ Imagens não carregam (aparecem placeholder)

**Causas:**
- API Key não configurada
- Sem conexão com internet
- URL da imagem inválida
- TMDB API fora do ar

**Verificações:**
```typescript
// Testar URL manualmente
console.log(getImageUrl(movie.poster_path, 'poster'));
// Deve retornar algo como:
// https://image.tmdb.org/t/p/w500/caminho.jpg
```

**Solução:**
```bash
# Verificar se consegue acessar a API
curl "https://api.themoviedb.org/3/movie/popular?api_key=SUA_KEY&language=pt-BR"
```

---

## 6️⃣ Erros TypeScript

### ❌ "Property 'X' does not exist"
```
Property 'vote_average' does not exist on type 'Movie'
```

**Solução:**
Verificar se os tipos estão importados corretamente:
```typescript
import { Movie, MovieDetails } from '../types/movie.types';

// Verificar se a propriedade existe na interface
interface Movie {
  vote_average: number; // ✅ Deve estar definida
}
```

---

### ❌ "Cannot find name 'navigation'"
```
Cannot find name 'navigation'
```

**Solução:**
Verificar props do componente:
```typescript
// ✅ CORRETO
interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  // navigation está disponível aqui
};
```

---

## 7️⃣ Erros de Navegação

### ❌ "The action 'NAVIGATE' was not handled"
```
The action 'NAVIGATE' with payload {"name":"MovieDetails"} was not handled
```

**Causas:**
- Rota não existe no Navigator
- Nome da rota incorreto (case-sensitive)

**Solução:**
```typescript
// Verificar se a rota está definida no AppNavigator
<Stack.Screen name="MovieDetails" component={MovieDetailsScreen} />

// Verificar se o nome está correto ao navegar
navigation.navigate('MovieDetails', { movieId }); // ✅ Correto
navigation.navigate('movieDetails', { movieId }); // ❌ Case incorreto
```

---

## 8️⃣ Erros de Performance

### ❌ App lento ou travando

**Soluções:**

1. **Usar FlatList corretamente:**
```typescript
<FlatList
  data={movies}
  keyExtractor={(item) => item.id.toString()} // ✅ Importante
  removeClippedSubviews={true} // Performance
  maxToRenderPerBatch={10}
  windowSize={21}
/>
```

2. **Otimizar imagens:**
```typescript
<Image
  source={{ uri }}
  resizeMode="cover" // Em vez de 'contain'
  style={{ width: 100, height: 150 }} // Dimensões fixas
/>
```

3. **Memo em componentes:**
```typescript
export const MovieCard = React.memo<MovieCardProps>(({ movie, onPress }) => {
  // ...
});
```

---

## 9️⃣ Erros de Build

### ❌ "Task :app:processDebugResources FAILED"

**Solução Android:**
```bash
cd android
./gradlew clean
cd ..
npm start -- --reset-cache
```

---

### ❌ "Pod install failed" (iOS)

**Solução:**
```bash
cd ios
pod deintegrate
pod install
cd ..
```

---

## 🔟 Erros Diversos

### ❌ Erro: "Invariant Violation: Text strings must be rendered..."

**Causa:**
Tentando renderizar variável não-string diretamente no JSX

**Solução:**
```typescript
// ❌ ERRADO
<Text>{movie.vote_average}</Text>

// ✅ CORRETO
<Text>{movie.vote_average.toString()}</Text>
<Text>{`${movie.vote_average}`}</Text>
```

---

### ❌ Erro: "Maximum update depth exceeded"

**Causa:**
Loop infinito de renderizações (geralmente em useEffect)

**Solução:**
```typescript
// ❌ ERRADO - Falta dependências
useEffect(() => {
  fetchMovies();
});

// ✅ CORRETO
useEffect(() => {
  fetchMovies();
}, []); // Array de dependências

// ✅ OU com callback
useEffect(() => {
  fetchMovies();
}, [fetchMovies]);
```

---

## 📱 Testes no Dispositivo

### Checklist de Teste:

```
Home Screen:
[ ] Filmes carregam ao abrir app
[ ] 4 categorias disponíveis (Populares, Melhores, Cartaz, Breve)
[ ] Pode alternar entre categorias
[ ] Pull-to-refresh funciona
[ ] Cards exibem informações corretas
[ ] Imagens carregam
[ ] Ao clicar, vai para detalhes

Search Screen:
[ ] Barra de busca aparece
[ ] Digitar aciona busca (3+ caracteres)
[ ] Resultados aparecem
[ ] Loading aparece durante busca
[ ] Mensagem quando sem resultados
[ ] Navega para detalhes ao clicar

Movie Details Screen:
[ ] Backdrop carrega
[ ] Poster carrega
[ ] Todas informações aparecem
[ ] Botão voltar funciona
[ ] Chips de gênero aparecem
[ ] Orçamento e receita formatados
[ ] Sinopse completa visível
```

---

## 🆘 Ainda com Problemas?

### 1. Verificar Logs
```bash
# No terminal onde o Expo está rodando
# Procure por erros em vermelho
```

### 2. Verificar Console do Navegador
```bash
# Se rodando no web
# F12 → Console → Procure erros
```

### 3. Verificar React Native Debugger
```bash
# Shake o dispositivo (ou Cmd+D no iOS, Cmd+M no Android)
# Selecione "Debug JS Remotely"
```

### 4. Recursos Úteis
- [Documentação Expo](https://docs.expo.dev/)
- [Documentação TMDB API](https://developers.themoviedb.org/3)
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Paper Docs](https://callstack.github.io/react-native-paper/)

### 5. Resetar Completamente
```bash
# Se nada funcionar, reset total:
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
expo start -c
```

---

## 📞 Informações de Debug Úteis

```bash
# Verificar versões
node --version
npm --version
expo --version

# Verificar portas em uso
lsof -i :19000  # Porta padrão do Expo

# Limpar completamente
watchman watch-del-all
rm -rf $TMPDIR/react-*
rm -rf node_modules
npm cache clean --force
npm install
```

---

**Lembre-se:** A maioria dos problemas é resolvida com:
1. ✅ Verificar API Key configurada
2. ✅ Limpar cache: `expo start -c`
3. ✅ Reinstalar dependências: `rm -rf node_modules && npm install`
4. ✅ Verificar conexão de rede
5. ✅ Usar modo tunnel se Wi-Fi não funcionar

Boa sorte! 🚀
