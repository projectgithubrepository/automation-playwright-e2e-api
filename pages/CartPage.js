class CartPage {
    constructor(page) {
        this.page = page;
        // Seletor para o item no carrinho (para verificar se foi adicionado)
        this.cartItem = page.locator('.cart_item');
        // Botão para iniciar o Checkout
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async getItemCount() {
        // Retorna quantos itens de carrinho estão visíveis na página
        return await this.cartItem.count();
    }

    async startCheckout() {
        // Clica no botão de checkout para iniciar o processo
        await this.checkoutButton.click();
    }
}

exports.CartPage = CartPage;