// Importa o módulo de teste do Playwright e o nosso Page Object de Login
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
// Vamos definir uma página simples para a tela de inventário, por enquanto
const INVENTORY_URL = 'https://www.saucedemo.com/inventory.html';

test.describe('Fluxo de Login na Sauce Demo', () => {
    
    test('Deve realizar login com sucesso e navegar para a página de inventário', async ({ page }) => {
        // 1. Inicializa o Page Object, passando a 'page' fornecida pelo Playwright
        const loginPage = new LoginPage(page);
        // 2. Ação de navegação
        await loginPage.navigate();
        // 3. Ação de login com credenciais válidas
        await loginPage.login('standard_user', 'secret_sauce');
        // 4. Verificação: Confirma que a URL atual é a da página de inventário
        await expect(page).toHaveURL(INVENTORY_URL);
        // opcional: Verifica se o título da página de inventário está correto
        await expect(page).toHaveTitle('Swag Labs');      
    }) 

    test('Deve exibir mensagem de erro ao tentar login com credenciais inválidas', async ({ page }) => {
        // 1. Inicializa o Page Object, passando a 'page' fornecida pelo Playwright
        const loginPage = new LoginPage(page);
        // 2. Ação de navegação
        await loginPage.navigate();
        // 3. Ação de login com credenciais inválidas
        await loginPage.login('invalid_user', 'wrong_password');
        // 4. Verificação: Confirma que a mensagem de erro é exibida
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.errorMessage).toContainText('Epic sadface');
    })
});