// Importa o módulo de teste do Playwright e o nosso Page Object de Login
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

// URL para Asserções
const CHECKOUT_STEP_ONE_URL = 'https://www.saucedemo.com/checkout-step-one.html';
const CHECKOUT_STEP_TWO_URL = 'https://www.saucedemo.com/checkout-step-two.html';
const CHECKOUT_COMPLETE_URL = 'https://www.saucedemo.com/checkout-complete.html';

test.describe('Fluxo E2E Completo de Compra na Sauce Demo', () => {
    
    // Este teste será o fluxo completo de CRUD (Criar item -> Finalizar/Validar)
    test('Deve completar a compra de um item com sucesso', async ({ page }) => {
        // 1. Inicializa o Page Object, passando a 'page' fornecida pelo Playwright
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        // 2. Ações de Login e Navegação        
        await loginPage.navigate();
        await loginPage.login('standard_user', 'secret_sauce');
        // 3. Verificação do título da página de inventário
        await expect(inventoryPage.pageTitle).toHaveText('Products');
        // 4. Adiciona um item ao carrinho
        await inventoryPage.addFirstItemToCart();
        //ou add item por nome
        // await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
        // 5. Navega para o carrinho e verifica que tem 1 item
        await inventoryPage.goToCart();
        expect(await cartPage.getItemCount()).toBe(1);
        
        // 6. Inicia o processo de Checkout
        await cartPage.startCheckout();
        // 7. Preenche as informações do Checkout (Step One)
        await checkoutPage.fillCheckoutInformation('Fulano', 'da Silva', '12345');
        // 8. Verificação: Confirma que estamos na página de Checkout Step Two
        await expect(checkoutPage.page).toHaveURL(CHECKOUT_STEP_TWO_URL);
        // 9. Finaliza a compra (CRUD - Update/Exclusao Lógica)
        await checkoutPage.finishOrder();
        // 10. Verificação: Confirma que a compra foi completada com sucesso
        await expect(checkoutPage.page).toHaveURL(CHECKOUT_COMPLETE_URL);
        //11. Verificação Final (Validar Mensagem de Sucesso)
        await expect(checkoutPage.completeHeader).toBeVisible();
        await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    }) 
});