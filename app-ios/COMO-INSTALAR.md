# Instalar o PrompterDub no iPhone (app nativo)

O app nativo salva os vídeos **direto na galeria de Fotos**. É a mesma aplicação do site, com câmera, microfone e galeria do iPhone.

## Do que você precisa
- Um Mac com **Xcode** (já tem ✔)
- **Node.js 24 ou mais novo**: baixe a versão "LTS" em https://nodejs.org e instale. Para conferir, abra o Terminal e digite `node -v`.
- O iPhone e o cabo para ligá-lo ao Mac
- Um Apple ID (a sua conta Apple normal serve)

## 1. Baixar e preparar o projeto (Terminal do Mac)
Abra o app **Terminal** e cole estes comandos, um de cada vez:

```bash
cd ~
git clone https://github.com/kayelabenedito/prompterdub.git
cd prompterdub/app-ios
npm run setup
npm run open
```

O último comando abre o projeto no Xcode.

## 2. Configurar a assinatura (Xcode, só na primeira vez)
1. Na coluna da esquerda, clique em **App** (o ícone azul, no topo).
2. Abra a aba **Signing & Capabilities**.
3. Em **Team**, clique em **Add an Account…** e entre com o seu Apple ID. Depois escolha **"Seu Nome (Personal Team)"**.
4. Se aparecer um erro sobre o **Bundle Identifier**, troque `app.prompterdub.ios` por algo único, por exemplo `app.prompterdub.ios.seunome`.

## 3. Instalar no iPhone
1. Ligue o iPhone ao Mac com o cabo, desbloqueie e toque em **Confiar** neste computador.
2. No topo do Xcode, onde aparece o nome do aparelho, escolha o **seu iPhone**.
3. No iPhone, ative o **Modo de Desenvolvedor**: Ajustes → Privacidade e Segurança → Modo de Desenvolvedor. O iPhone reinicia. A opção aparece depois do passo 2.
4. No Xcode, clique em **▶ (Run)**.
5. Na primeira vez, o iPhone diz que o desenvolvedor não é confiável. Vá em **Ajustes → Geral → VPN e Gerenciamento de Dispositivos**, toque no seu Apple ID e em **Confiar**. Depois abra o app.

## Atualizar o app quando o site mudar
```bash
cd ~/prompterdub
git pull
cd app-ios
npm run sync
```
Depois clique em **▶ Run** no Xcode de novo.

## Bom saber
- Com Apple ID **gratuito**, o app funciona por **7 dias**. Depois disso, é só ligar o iPhone e clicar em ▶ Run de novo. Com a conta Apple Developer paga (US$ 99 por ano), dura 1 ano e pode ir para a App Store.
- Na primeira gravação, o iPhone pede permissão para câmera, microfone e Fotos. Toque em **Permitir**.
- Se a câmera ou a galeria não funcionarem, confira em **Ajustes → PrompterDub**.
