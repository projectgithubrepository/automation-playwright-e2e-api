class InventoryPage {
    constructor(page) {
        this.page = page;
        // Seletor para o título da página de inventário
        this.pageTitle = page.locator('.title');
        // Seletor para o primeiro botão "Add to cart"
        this.firstAddToCartButton = page.locator('.inventory_item').first().locator('button');
        // Seletor para o ícone do carrinho de compras
        this.cartIcon = page.locator('.shopping_cart_link');
        // Seletor para o dropdown de filtro de produtos
        this.filterDropdown = page.locator('.product_sort_container');
        // Outros seletores relevantes para a página de inventário podem ser adicionados aqui  
        this.inventoryItems = page.locator('.inventory_item');
        this.cartButton = page.locator('.shopping_cart_link');
        this.filterDropdown = page.locator('.product_sort_container');
    }

    // Método para verificar se está na página correta
    async isAtInventoryPage() {
        // Verifica se o título da página é 'Products'
        return await (this.pageTitle.textContent()).includes('Products');
    }

    // Método para adicionar o primeiro item ao carrinho
    async addFirstItemToCart() {
        // Clica no primeiro botão "Add to cart"
        await this.firstAddToCartButton.click();
    }

    async goToCart() {
        // Clica no ícone do carrinho de compras para navegar para a página do carrinho
        await this.cartIcon.click();
    }
}

module.exports = { InventoryPage };