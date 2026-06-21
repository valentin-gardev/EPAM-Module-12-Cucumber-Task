const homePageComponents = require('../components/homepagecomponents/homePage.components')

class homePage {
    constructor(){
        this.components = new homePageComponents();
    };
    
    async openHomePage() {
        await browser.url('https://practicesoftwaretesting.com')
    };
};

module.exports = homePage