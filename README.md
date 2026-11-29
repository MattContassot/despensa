# Despensa

App (PWA) de estoque de casa e lista de compras do supermercado.

- **Itens:** cadastro com categoria, unidade, compra mínima, corredor em cada mercado, preço atual, preço anterior e histórico (preço, data e mercado).
- **Estoque:** quanto tem em casa e quanto quer ter.
- **Lista:** gerada sozinha com o que está abaixo do desejado, ordenada pelos corredores do mercado escolhido. Ao finalizar a compra, o estoque e os preços são atualizados.
- **Sincronização:** os dados ficam no Firebase (Google), com login Google. Só os e-mails liberados nas regras conseguem acessar.
- **Offline:** abre e funciona sem internet; as alterações são enviadas quando a conexão volta.

Endereço do app: **https://mattcontassot.github.io/despensa/**

---

## 1. Configurar o Firebase (uma vez só)

1. Acesse **https://console.firebase.google.com** com sua conta Google e clique em **Criar projeto** (ou "Adicionar projeto").
   Nome: `despensa`. O Google Analytics pode ficar **desativado**.
2. No menu da esquerda: **Criação → Authentication → Vamos começar**.
   Na aba **Método de login**, escolha **Google**, ative, selecione seu e-mail de suporte e clique em **Salvar**.
3. Ainda em Authentication, vá em **Configurações → Domínios autorizados → Adicionar domínio** e coloque:
   `mattcontassot.github.io`
4. No menu: **Criação → Firestore Database → Criar banco de dados**.
   Local: **southamerica-east1 (São Paulo)**. Modo: **produção**.
5. No Firestore, abra a aba **Regras**, apague tudo, cole o texto abaixo trocando os dois e-mails pelos de vocês e clique em **Publicar**:

   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /casas/{casa}/{document=**} {
         allow read, write: if request.auth != null
           && request.auth.token.email in ['SEU_EMAIL@gmail.com', 'EMAIL_DA_ALANA@gmail.com'];
       }
     }
   }
   ```

6. Clique na engrenagem ao lado de "Visão geral do projeto" → **Configurações do projeto**.
   Em **Seus apps**, clique no ícone **`</>`** (Web), dê o apelido `Despensa`, **não** marque o Firebase Hosting e clique em **Registrar app**.
   Vai aparecer um bloco `const firebaseConfig = { apiKey: "...", ... }`. Copie esses valores para o arquivo `firebase-config.js` (ou mande para o Claude fazer isso).
   Esses valores não são senha e podem ficar públicos. Quem protege os dados são o login e as regras do passo 5.

## 2. Publicar no GitHub Pages (uma vez só)

No repositório: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
Em 1 ou 2 minutos o app fica no ar em https://mattcontassot.github.io/despensa/

## 3. Instalar no celular (Android)

1. Abra o endereço do app no **Chrome**.
2. Toque em **⋮ → Instalar app** (ou "Adicionar à tela inicial").
3. Abra pelo ícone e toque em **Entrar com Google**.

Faça o mesmo no celular da Alana, que entra com o e-mail dela.

## Atualizações

Quando uma versão nova for enviada ao repositório, o app se atualiza sozinho na próxima vez em que for aberto com internet.
Se não atualizar, feche o app e abra de novo.

## Backup

**Ajustes → Exportar backup** baixa um arquivo `.json` com tudo. **Importar backup** substitui os dados pelos do arquivo.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O app inteiro (telas, regras de estoque e lista) |
| `firebase-config.js` | Configuração do seu projeto Firebase |
| `sw.js` | Faz o app abrir sem internet |
| `manifest.webmanifest` + `icons/` | Nome, ícone e modo tela cheia para instalar no celular |
