//importa o Page Object que acabamos de criar
import LoginPage from "../pages/LoginPage";

describe('Fluxo de Login na Sauce Demo', () => {

    it('Deve realizar login com sucesso e navegar para a página de inventário', () => {
        //1. Ação de navegação
        const loginPage = new LoginPage();
        loginPage.navigate();
        //2. Ação de login com credenciais válidas
        loginPage.login('standard_user', 'secret_sauce');
        //3. Verificação: Confirma que a URL atual é a da página de inventário  
        cy.url().should('include', '/inventory.html');
        //opcional: Verifica se o título da página de inventário está correto
        cy.title().should('eq', 'Swag Labs');
    });
    
    it('Deve exibir mensagem de erro ao tentar login com credenciais inválidas', () => {
        //1. Ação de navegação
        const loginPage = new LoginPage();
        loginPage.navigate();
        //2. Ação de login com credenciais inválidas
        loginPage.login('invalid_user', 'wrong_password');
        //3. Verificação: Confirma que a mensagem de erro é exibida
        loginPage.errorMessage.should('be.visible').and('contain.text', 'Epic sadface');
    });
});