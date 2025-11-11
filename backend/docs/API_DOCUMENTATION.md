# Documentação da API - Zapbroker

Esta documentação detalha os endpoints disponíveis na API do Zapbroker, com exemplos de requisições, respostas e códigos de status.

## Autenticação

A maioria dos endpoints requer autenticação via token JWT. O token deve ser enviado no header `Authorization` como `Bearer <token>`. Para operações que dependem de um tenant específico, o ID do tenant deve ser enviado no header `X-Tenant-Id`.

---

## 1. Autenticação (`/api/auth`)

### 1.1 Login de Usuário

Autentica um usuário e retorna um token JWT e informações do usuário.

-   **Método**: `POST`
-   **Endpoint**: `/api/auth/login`
-   **Permissões**: Pública

<details>
<summary><strong>Exemplo de Requisição (Body)</strong></summary>

```json
{
  "email": "admin@astracampaign.com",
  "senha": "password123"
}
```

</details>

<details>
<summary><strong>Exemplo de Resposta de Sucesso (200 OK)</strong></summary>

```json
{
  "success": true,
  "message": "Login realizado com sucesso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "clx2z5q8p0000u8kwh3f2g9v1",
      "nome": "Admin Geral",
      "email": "admin@astracampaign.com",
      "role": "SUPERADMIN",
      "ativo": true,
      "ultimoLogin": "2025-11-06T10:00:00.000Z",
      "criadoEm": "2025-11-06T00:00:00.000Z"
    }
  }
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **400 Bad Request (Dados Inválidos)**
    ```json
    {
      "success": false,
      "message": "Dados inválidos",
      "errors": [
        {
          "type": "field",
          "value": "admin@",
          "msg": "E-mail inválido",
          "path": "email",
          "location": "body"
        }
      ]
    }
    ```
-   **401 Unauthorized (Credenciais Inválidas)**
    ```json
    {
      "success": false,
      "message": "Credenciais inválidas"
    }
    ```
-   **401 Unauthorized (Usuário Inativo)**
    ```json
    {
      "success": false,
      "message": "Usuário inativo. Entre em contato com o administrador."
    }
    ```

</details>

---

### 1.2 Registrar Novo Usuário

Cria um novo usuário no sistema.

-   **Método**: `POST`
-   **Endpoint**: `/api/auth/register`
-   **Permissões**: `SUPERADMIN`

<details>
<summary><strong>Exemplo de Requisição (Body)</strong></summary>

```json
{
  "nome": "Novo Admin",
  "email": "novoadmin@empresa.com",
  "senha": "Password@123",
  "role": "ADMIN",
  "tenantId": "cly1x9a1b0000u8kwh3f2g9v1"
}
```

</details>

<details>
<summary><strong>Exemplo de Resposta de Sucesso (201 Created)</strong></summary>

```json
{
  "success": true,
  "message": "Usuário criado com sucesso",
  "data": {
    "user": {
      "id": "cly2a8b3c0001u8kwh4g5h9f2",
      "nome": "Novo Admin",
      "email": "novoadmin@empresa.com",
      "role": "ADMIN",
      "ativo": true,
      "ultimoLogin": null,
      "criadoEm": "2025-11-06T10:05:00.000Z"
    }
  }
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **400 Bad Request (E-mail já existe)**
    ```json
    {
      "success": false,
      "message": "E-mail já está em uso"
    }
    ```
-   **403 Forbidden (Acesso Negado)**
    ```json
    {
      "error": "Acesso negado. Apenas SUPERADMIN pode realizar esta operação."
    }
    ```

</details>

---

## 2. Campanhas (`/api/campaigns`)

### 2.1 Criar Campanha

Cria uma nova campanha de mensagens.

-   **Método**: `POST`
-   **Endpoint**: `/api/campaigns`
-   **Permissões**: Autenticado

<details>
<summary><strong>Exemplo de Requisição (Body)</strong></summary>

```json
{
  "nome": "Campanha de Lançamento Novembro",
  "targetTags": ["cly3b8c4d0002u8kwh5h6i9g3", "cly3b8d5e0003u8kwh6i7j9h4"],
  "sessionNames": ["vendas_c52982e8"],
  "messageType": "text",
  "messageContent": {
    "text": "Olá {nome}, temos uma novidade incrível para você!"
  },
  "randomDelay": 5,
  "startImmediately": true,
  "scheduledFor": null
}
```

</details>

<details>
<summary><strong>Exemplo de Resposta de Sucesso (201 Created)</strong></summary>

```json
{
  "message": "Campanha criada com sucesso",
  "campaign": {
    "id": "cly4c9e6f0004u8kwh7j8k9l5",
    "nome": "Campanha de Lançamento Novembro",
    "status": "RUNNING",
    "totalContacts": 150,
    "sentContacts": 0,
    "failedContacts": 0,
    "startImmediately": true,
    "scheduledFor": null,
    "criadoEm": "2025-11-06T10:10:00.000Z",
    "tenantId": "cly1x9a1b0000u8kwh3f2g9v1",
    "targetTags": ["cly3b8c4d0002u8kwh5h6i9g3", "cly3b8d5e0003u8kwh6i7j9h4"],
    "sessionNames": ["vendas_c52982e8"],
    "messageContent": {
      "text": "Olá {nome}, temos uma novidade incrível para você!"
    }
  }
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **400 Bad Request (Dados Inválidos)**
    ```json
    {
      "errors": [
        {
          "type": "field",
          "msg": "Nome da campanha é obrigatório",
          "path": "nome",
          "location": "body"
        }
      ]
    }
    ```
-   **400 Bad Request (Sessão Inativa)**
    ```json
    {
      "error": "Nenhuma sessão WhatsApp ativa encontrada nas selecionadas"
    }
    ```

</details>

---

### 2.2 Listar Campanhas

Lista as campanhas com paginação e busca.

-   **Método**: `GET`
-   **Endpoint**: `/api/campaigns`
-   **Permissões**: Autenticado
-   **Query Params**:
    -   `page` (number, opcional, default: 1): Número da página.
    -   `limit` (number, opcional, default: 10): Itens por página.
    -   `search` (string, opcional): Termo para buscar no nome da campanha.

<details>
<summary><strong>Exemplo de Resposta de Sucesso (200 OK)</strong></summary>

```json
{
  "campaigns": [
    {
      "id": "cly4c9e6f0004u8kwh7j8k9l5",
      "nome": "Campanha de Lançamento Novembro",
      "status": "COMPLETED",
      "totalContacts": 150,
      "sentContacts": 148,
      "failedContacts": 2,
      "criadoEm": "2025-11-06T10:10:00.000Z",
      "targetTags": ["cly3b8c4d0002u8kwh5h6i9g3"],
      "sessionNames": ["vendas_c52982e8"],
      "messageContent": { "text": "Olá {nome}..." },
      "_count": {
        "messages": 150
      }
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 10,
  "totalPages": 1
}
```

</details>

---

## 3. Contatos (`/api/contacts`)

### 3.1 Criar Contato

Adiciona um novo contato ao tenant.

-   **Método**: `POST`
-   **Endpoint**: `/api/contacts`
-   **Permissões**: Autenticado

<details>
<summary><strong>Exemplo de Requisição (Body)</strong></summary>

```json
{
  "nome": "João da Silva",
  "telefone": "+5511987654321",
  "email": "joao.silva@example.com",
  "observacoes": "Cliente potencial, contatado em feira.",
  "categoriaId": "cly3b8c4d0002u8kwh5h6i9g3"
}
```

</details>

<details>
<summary><strong>Exemplo de Resposta de Sucesso (201 Created)</strong></summary>

```json
{
  "id": "cly5d0f7g0005u8kwh8l9m0n6",
  "nome": "João da Silva",
  "telefone": "+5511987654321",
  "email": "joao.silva@example.com",
  "observacoes": "Cliente potencial, contatado em feira.",
  "categoriaId": "cly3b8c4d0002u8kwh5h6i9g3",
  "tenantId": "cly1x9a1b0000u8kwh3f2g9v1",
  "criadoEm": "2025-11-06T10:15:00.000Z"
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **400 Bad Request (Cota Excedida)**
    ```json
    {
      "error": "Limite de contatos atingido para este tenant."
    }
    ```

</details>

---

## 4. Sessões WhatsApp (`/api/waha`)

### 4.1 Criar Sessão

Cria uma nova sessão de WhatsApp para conexão.

-   **Método**: `POST`
-   **Endpoint**: `/api/waha/sessions`
-   **Permissões**: Autenticado

<details>
<summary><strong>Exemplo de Requisição (Body)</strong></summary>

```json
{
  "name": "Atendimento Principal",
  "provider": "EVOLUTION"
}
```

</details>

<details>
<summary><strong>Exemplo de Resposta de Sucesso (200 OK)</strong></summary>

```json
{
  "name": "Atendimento Principal_c52982e8",
  "status": "SCAN_QR_CODE",
  "provider": "EVOLUTION",
  "displayName": "Atendimento Principal"
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **409 Conflict (Sessão já existe)**
    ```json
    {
      "error": "Já existe uma conexão com este nome"
    }
    ```

</details>

---

### 4.2 Iniciar Sessão e Obter QR Code

Inicia o processo de conexão de uma sessão e retorna o QR Code para ser escaneado.

-   **Método**: `POST`
-   **Endpoint**: `/api/waha/sessions/:sessionName/start`
-   **Permissões**: Autenticado
-   **Path Params**:
    -   `sessionName` (string, obrigatório): O nome real da sessão (ex: `Atendimento Principal_c52982e8`).

<details>
<summary><strong>Exemplo de Resposta de Sucesso (200 OK)</strong></summary>

```json
{
  "qr": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6e...",
  "status": "SCAN_QR_CODE"
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **404 Not Found (Sessão não encontrada)**
    ```json
    {
      "error": "Sessão não encontrada"
    }
    ```

</details>

---

## 5. Tenants (`/api/tenants`)

### 5.1 Criar Tenant

Cria um novo tenant (empresa) com um usuário administrador inicial e define suas cotas.

-   **Método**: `POST`
-   **Endpoint**: `/api/tenants`
-   **Permissões**: `SUPERADMIN`

<details>
<summary><strong>Exemplo de Requisição (Body)</strong></summary>

```json
{
  "name": "Nova Empresa Exemplo",
  "adminUser": {
    "nome": "Admin da Empresa",
    "email": "admin@novaempresa.com",
    "senha": "PasswordStrong@123"
  },
  "quotas": {
    "maxUsers": 10,
    "maxContacts": 5000,
    "maxCampaigns": 100,
    "maxConnections": 3
  }
}
```

</details>

<details>
<summary><strong>Exemplo de Resposta de Sucesso (201 Created)</strong></summary>

```json
{
  "success": true,
  "message": "Tenant criado com sucesso",
  "tenant": {
    "id": "cly6e1g8h0006u8kwh9m0n1o2",
    "slug": "nova-empresa-exemplo",
    "name": "Nova Empresa Exemplo",
    "active": true,
    "createdAt": "2025-11-06T10:20:00.000Z"
  },
  "adminUser": {
    "id": "cly6e1i9j0007u8kwh0p1q2r3",
    "nome": "Admin da Empresa",
    "email": "admin@novaempresa.com",
    "role": "ADMIN"
  }
}
```

</details>

<details>
<summary><strong>Exemplos de Respostas de Erro</strong></summary>

-   **400 Bad Request (Email do admin já existe)**
    ```json
    {
      "success": false,
      "message": "Email do administrador já existe"
    }
    ```
-   **403 Forbidden (Acesso Negado)**
    ```json
    {
      "success": false,
      "message": "Acesso negado. Apenas SUPERADMIN pode criar tenants."
    }
    ```

</details>