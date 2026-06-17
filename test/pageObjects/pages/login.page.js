const loginPageComponents = require('../components/logincomponents/login.components')


class loginPage {
    constructor() {
        this.components = new loginPageComponents();
    };
    // Fetch window
    async openLoginPage() {
        await browser.url('https://practicesoftwaretesting.com/auth/login')
    };
};

module.exports = loginPage;