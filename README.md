# Zoraide Festas

Aplicativo Expo da Zoraide Festas. Produtos e bairros são carregados do Cloud Firestore, imagens ficam no Cloud Storage e a área administrativa usa Firebase Authentication.

## Configuração do Firebase

1. Crie ou selecione um projeto no [Firebase Console](https://console.firebase.google.com/), registre um app Web e copie os valores de configuração do SDK.
2. Na pasta `ZoraideFestas-app`, copie `.env.example` para `.env.local` e preencha as seis variáveis com os valores do app Web. Esses valores identificam o projeto, mas não são credenciais de servidor.
3. No console, habilite **Authentication > E-mail/senha**, crie o banco em **Firestore Database** e habilite **Storage**.
4. Publique as regras incluídas neste projeto usando a Firebase CLI:

   ```bash
   firebase deploy --only firestore:rules,storage --project SEU_PROJECT_ID
   ```

5. Crie o usuário administrador em **Authentication**. Depois, no Firestore, crie manualmente um documento vazio em `admins/{UID_DO_USUARIO}`. Não crie esse documento por meio do app: as regras impedem alterações nessa coleção.
6. Reinicie o Expo após preencher o `.env.local`:

   ```bash
   npx expo start
   ```

O app disponibiliza leituras públicas para produtos, imagens e bairros. Escritas exigem uma conta listada em `admins`; as regras validam os dados de produtos e limitam imagens a 10 MB. A sessão de autenticação é persistida no dispositivo.
