import { test, expect } from '@playwright/test';

// Definimos o baseURL para não precisar digitar o domínio em cada requisição
// Usamos JSONPlaceholder para testes de API públicos (endpoints /users, /posts, etc.)
test.use({
    baseURL: 'https://jsonplaceholder.typicode.com',
}); 

test.describe('Testes CRUD de API com Playwright Request', () => {
    
    //1. Teste GET
    test('Deve buscar todos os usuários e validar o status e a contagem', async ({ request }) => {
        const response = await request.get('/users');

        //1.1 Verifica o status da resposta
        expect(response.status()).toBe(200);

        //1.2 Validação básica do corpo da resposta (BODY)
        const users = await response.json();
        //Espera que haja 10 usuários na lista
        expect(users.length).toBe(10);
    });

    //2. Teste POST (Criação)
    test('Deve criar um novo post e validar o status e o corpo da resposta', async ({ request }) => {
        const newPost = {
            title: 'foo-qa',
            body: 'bar-automation',
            userId: 1
        };

        const response = await request.post('/posts', {
            data: newPost
        });

        //2.1 Verifica o status da resposta
        expect(response.status()).toBe(201);
        //2.2 Validação do corpo da resposta (se foi criado com os dados corretos)
        const createdPost = await response.json();
        expect(createdPost.title).toBe(newPost.title);
        expect(createdPost.id).toBeDefined(); // Verifica se um ID foi atribuído
    });

    //3. Teste PUT (Atualização)
    test('Deve atualizar um post existente e verificar a modificação', async ({ request }) => {
        const updatedData = {
            id: 1,
            title: 'updated title by automation',
            body: 'new body content',
            userId: 1
        };
        // Envia a requisição PUT para atualizar o post com ID 1
        const response = await request.put('/posts/1', {
            data: updatedData
        });
        //3.1 Verifica o status da resposta
        expect(response.status()).toBe(200);
        //3.2 Validação do corpo da resposta (se foi atualizado com os dados corretos)
        const updatedPost = await response.json();
        expect(updatedPost.title).toBe(updatedData.title);
        expect(updatedPost.body).toBe(updatedData.body);
    });

    //4. Teste DELETE (Exclusão)
    test('Deve deletar um post e validar o status de exclusão', async ({ request }) => {
        // Envia a requisição DELETE para remover o post com ID 1
        const response = await request.delete('/posts/1');
        //4.1 Verifica o status da resposta
        expect(response.status()).toBe(200);

        // Nota: O corpo da resposta de um DELETE bem-sucedido geralmente é vazio ou {}
    });
});
    