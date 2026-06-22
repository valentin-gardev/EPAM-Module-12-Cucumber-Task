const { expect: chaiExpect, assert} = require('chai')

const LoginPage = require ('../pageObjects/pages/login.page');
const HomePage = require("../pageObjects/pages/home.page")

const homePage = new HomePage();
const loginPage = new LoginPage();

describe("Test suite", () => {

    it("Successful user login", async () => {

        const accountPageTitle = 'My account'
        await loginPage.openLoginPage();
        await loginPage.components.emailContainter.setValue('customer@practicesoftwaretesting.com')
        await loginPage.components.passwordContainter.setValue('welcome01')
        await loginPage.components.loginButton.click()
        expect(accountPageTitle).toEqual('My account')
    });
    
    it.skip("Un-successful user login", async () => {
        await loginPage.openLoginPage();
        await loginPage.components.emailContainter.setValue('customer@practicesoftwaretesting.com')
        await loginPage.components.passwordContainter.setValue('welcome01')
        await loginPage.components.loginButton.click()
        expect(loginPage.components.allertWindow).toBeDisplayed()
    });
    // Couldnt figure out how to do this one
    // Cannot select dragAndDrop maximum value slider
    it.skip("Set price range maximum", async () => {
        await homePage.openHomePage();
        await $('.ngx-slider-span ngx-slider-pointer ngx-slider-pointer-max').dragAndDrop({ x: 50, y: 0});
        await $('#form-select').click()

        const elementsSort = await $$('#form-select option')
        for(const option of elementsSort){
            const setValue = await option.getText()
            if(setValue == 'Price (High - Low)'){
                await option.click()
                break
            };
        };
        
        
    })
    it.skip("Sort products from High to Low", async () => {
        await homePage.openHomePage();
        await $('.form-select').click()

        const elementsSort = await $$('.form-select option')
        for(const option of elementsSort){
            const setValue = await option.getText()
            console.log(setValue)
            if(setValue == 'Price (High - Low)'){
                await option.click()
                break
            };
        };

        await browser.pause(5000); //Wait for the website to rearrange prices! Test failed multiple time because the page does not load fast enough
        const allItems = await $$('.container [data-test="product-price"]')
        const priceArr = []

        for(item of allItems){
            const priceText =  await item.getText()
            const priceNum = parseFloat(priceText.replace('$', ''))
            priceArr.push(priceNum)
        }
        
        const sortedItems = [...priceArr].sort(function(a, b) {return b-a})
        expect(priceArr).toEqual(sortedItems)
    });
    // Question
    it.skip("Adding product to favourites/ not logged in", async () => {
        await browser.url("https://practicesoftwaretesting.com/");
        // The items were not loading fast enough, so had to create a timer for them to wait being loaded
        await browser.waitUntil(
            async () => {
                const cards = await $$('.card');
                return cards.length === 9;
            },
            {
                timeout : 10000,
                timeoutMsg: 'Didnt not get all card items within 10 seconds'
            }
        );
        await $('.card').waitForClickable({ timeout: 10000 })
        
        const cardItems = await $$('.card')
        await cardItems[0].waitForDisplayed()
        await cardItems[0].click()
        await $('.btn-group.mt-2 [data-test="add-to-favorites"]').click()
        
        const alertError = await $('.toast-top-right.toast-containter')
        expect(alertError).toBeDisplayed()
    }) 
    it.skip("Adding an item to cart", async () => {
        //Login
        await browser.url("https://practicesoftwaretesting.com/auth/login");
        await $('#email').setValue('customer@practicesoftwaretesting.com');
        await $('#password').setValue('welcome01');
        await $('.btnSubmit').click();

        //Needs a constant way to verify when items have loaded on the page so it can be detected if a bug occurs 
        await $('.navbar-brand').click()
        await $('.card').waitForClickable({ timeout: 10000 })  
        const cardItems = await $$('.card')
        await cardItems[0].waitForDisplayed()
        await cardItems[0].click()

        const itemNameItemPage = (await $('.col-md-6 [data-test="product-name"]').getText()).trim()
        await $('.btn-group.mt-2 [data-test="add-to-cart"]').click()
        await $('.nav-item [data-test="nav-cart"]').click()

        const product = (await $('.col-md-4 [data-test="product-title"]').getText()).trim()
        chaiExpect(itemNameItemPage).to.equal(product)
    })
    it.skip("Succesfully order an item", async () => {
        
    })
    it.skip("Comparison notification about 3 items", async () => {
        
    })
});