# 🚀 Guia de Instalação Rápida

## Passo 1: Instalar Node.js
Certifique-se de ter o Node.js instalado (versão 14+):
```bash
node --version
```

## Passo 2: Instalar Expo CLI (Globalmente)
```bash
npm install -g expo-cli
```

## Passo 3: Clonar/Baixar o Projeto
Navegue até a pasta do projeto:
```bash
cd MovieExplorerApp
```

## Passo 4: Instalar Dependências
```bash
npm install
```

## Passo 5: Obter API Key do TMDB

### 5.1. Criar conta no TMDB
- Acesse: https://www.themoviedb.org/
- Clique em "Cadastre-se" e crie uma conta gratuita

### 5.2. Solicitar API Key
1. Faça login no TMDB
2. Vá em: **Perfil → Configurações → API**
3. Clique em **"Criar"** ou **"Request an API Key"**
4. Selecione: **"Developer"**
5. Aceite os termos de uso
6. Preencha o formulário:
   - **Application Name**: Movie Explorer App
   - **Application URL**: http://localhost (ou deixe em branco)
   - **Application Summary**: Educational app for learning React Native
7. Clique em **"Submit"**
8. Copie sua **API Key (v3 auth)**

### 5.3. Configurar API Key no Projeto
1. Abra o arquivo: `src/config/api.config.ts`
2. Localize a linha:
   ```typescript
   API_KEY: 'SUA_CHAVE_API_AQUI',
   ```
3. Substitua por sua chave real:
   ```typescript
   API_KEY: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6',
   ```
4. Salve o arquivo

## Passo 6: Iniciar o Projeto
```bash
npm start
```

Isso abrirá o Expo Developer Tools no navegador.

## Passo 7: Executar no Dispositivo/Emulador

### Opção A: Dispositivo Físico (Recomendado para iniciantes)
1. Instale o app **Expo Go** no seu celular:
   - **Android**: [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - **iOS**: [App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Abra o Expo Go no celular
3. Escaneie o QR Code que aparece no terminal ou no navegador
4. Aguarde o app carregar

### Opção B: Emulador Android
1. Tenha o Android Studio instalado com um emulador configurado
2. Inicie o emulador
3. No terminal do Expo, pressione `a`

### Opção C: Simulador iOS (somente macOS)
1. Tenha o Xcode instalado
2. No terminal do Expo, pressione `i`

### Opção D: Web Browser
1. No terminal do Expo, pressione `w`
2. O app abrirá no navegador (algumas funcionalidades podem ter limitações)

## ✅ Verificação

Se tudo estiver correto, você verá:
- Tela inicial com categorias de filmes (Populares, Melhores, Em Cartaz, Em Breve)
- Lista de filmes com posters e informações
- Ícone de busca no header

## 🐛 Problemas Comuns

### Erro: "API Key inválida"
- ✅ Verifique se copiou a chave completa
- ✅ Certifique-se de usar a API Key v3 (não v4)
- ✅ Verifique se não há espaços antes/depois da chave

### Erro: "Cannot find module"
- ✅ Execute `npm install` novamente
- ✅ Delete a pasta `node_modules` e execute `npm install`

### Expo não inicia
- ✅ Execute `npm install -g expo-cli` para atualizar
- ✅ Limpe o cache: `expo start -c`

### App não carrega no dispositivo
- ✅ Certifique-se de estar na mesma rede Wi-Fi
- ✅ Desative VPN se estiver usando
- ✅ Tente usar o modo Tunnel: `expo start --tunnel`

### Imagens não aparecem
- ✅ Verifique sua conexão com a internet
- ✅ Confirme que a API Key está configurada corretamente

## 📞 Suporte

Se continuar com problemas:
1. Verifique os logs no terminal
2. Consulte a [documentação do Expo](https://docs.expo.dev/)
3. Verifique a [documentação da API TMDB](https://developers.themoviedb.org/3)

## 🎉 Pronto!

Agora você pode explorar o app, buscar filmes e ver os detalhes!

---

**Dica**: Para parar o servidor, pressione `Ctrl + C` no terminal.
