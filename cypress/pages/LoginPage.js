// Não precisa importar o cy, ele é global no Cypress
class LoginPage {

    get usernameInput() {   
        return cy.get('#user-name');
    }

    get passwordInput() {   
        return cy.get('#password');
    }

    get loginButton() {   
        return cy.get('#login-button');
    }

    get errorMessage() {   
        return cy.get('[data-test="error"]');
    }
    
    // Método de ação principal:
    navigate() {   
        cy.visit('https://www.saucedemo.com/');
    }

    login(username, password) {  
        this.usernameInput.type(username);
        this.passwordInput.type(password);
        this.loginButton.click();
    }
}

// Exporta a classe para ser usada nos testes
export default LoginPage;