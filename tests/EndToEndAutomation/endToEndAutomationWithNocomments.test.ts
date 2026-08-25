import {test,expect} from '@playwright/test';

test('end To End Automation', async({page}) =>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    //Store our email in a variable we can use it commonly by calling this 
    const email = "syed989@gmail.com";
    //user email locating using css
    await page.locator("#userEmail").fill(email);
    //userpassword
    await page.locator("#userPassword").fill("Syed@007009");
    await page.locator("#login").click();
    //locating all the items in the dashboard page using xpath
    const productTitles = page.locator("//div[@class = 'card-body']/h5/b");
    //waiting for atleast first element to get available so that we can use allTextContents will wait as it 
    //doesnot have autowait
    await productTitles.first().waitFor();
    //getting all the items using allTextContents
    const allProducts = await productTitles.allTextContents();
    console.log(allProducts);

    //DashBoard page we are going to select particular item and click add to cart
    //first we'll use a locator that locates all the element along with it contains add to cart button
    //.card-body a css selector matches all the items along with its view and cart button 
    const products = page.locator(".card-body");
    //intially declare our product name we can use it for comaprision inside the loop
    const product_Name = "ZARA COAT 3";
    //getting product count so we can use it for length of iteration i.e till how many iterate
    const itemCount = await products.count();
    for(let i = 0; i<itemCount; i++){
        if(await products.nth(i).locator("b").textContent() === product_Name){
            //as text is present we are directly passing it in our locator 
           await products.nth(i).locator("text = Add To Cart").click();
           break;
        }
    }

    //locating and clicking cart button to go to cart page
    //xpath is //button[contains(@routerlink,'cart')] and css is [routerlink*= 'cart']
    await page.locator("[routerlink*= 'cart']").click();
    const ourProduct = page.locator("h3",{hasText : "ZARA COAT 3"});
    await expect(ourProduct).toBeVisible();
    //clicking the checkout button xpath = //button[text() = 'Checkout'] , direct text "text=checkout"
    await page.locator("//button[text() = 'Checkout']").click();

    //checkout page
    //Filling personal information
    //credit card number
    await page.locator("//div[text() = 'Credit Card Number ']/following-sibling::input").fill("9098 7645 3219 0978");
    //expiry date --> for month w ehave used label to select and for year we have visible text
    await page.locator("//select[@class = 'input ddl']").first().selectOption({label : '10'});
    await page.locator("//select[@class = 'input ddl']").last().selectOption('26');
    //cvv code
    await page.locator("//div[text() = 'CVV Code ']/following-sibling::input").fill("950");
    //name on card
    await page.locator("//div[text() = 'Name on Card ']/following-sibling::input").fill("Syed");
    
    //Shipping information
    await page.locator("[placeholder = 'Select Country']").pressSequentially("ind",{delay: 150});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    //as our dropdown contains all the suggestions we are going to iterate through this to select our option
    //first locate the buttons then get count so that we can say the length of iteration
    const dropdownCount = await dropdown.locator("button").count();
    for(let i = 0; i<dropdownCount; i++){
       const ourOption = await dropdown.locator("button").nth(i).textContent();
       if(ourOption?.trim() === "India"){
          await dropdown.locator("button").nth(i).click();
          break;
       }
       
    }

    await expect(page.locator(".user__name label")).toHaveText(email);
    await page.locator(".action__submit").click();

    
    //ThankYou for orders page
    //assert whether this text 'ThankYou for orders page' is displaying
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderID = 
    (await page.locator(".em-spacer-1 .ng-star-inserted").textContent())?.replace(/\|/g,"").trim() ?? "";
    console.log(orderID);

    //Orders history 
    await page.locator("button[routerlink*= 'myorders']").click();

    //Waiting for table to get listed as count doesnt have autowait when we directly give count
    //it wont wait for table and return us couunt as 0 which results in script not executing properly
    await page.locator("table tbody").waitFor();

    //Here we got a table and all our details are listed 
    //here we are going to get the tbody in which we have tr 
    const rows = page.locator("table tbody tr");
    const rowsCount = await rows.count();
    for(let i = 0; i<rowsCount; i++){
       const rowOrderId = (await rows.nth(i).locator("th").textContent())?.trim() ?? ""; 
       if(orderID.includes(rowOrderId)){
        await rows.nth(i).locator("button[class = 'btn btn-primary']").click();
        break;
       }
    }

    //Asserting our orderID in orders summary page is same as our orderID generated before 
    //after clicking view 
    const orderSummaryOrderID = page.locator(".col-text");
    expect(orderSummaryOrderID).toHaveText(orderID);

    //Checking Billing email and country in ordersummary page
    const billingEmail = page.locator("//div[normalize-space()='Billing Address']/following-sibling::p[1]");
    await expect(billingEmail).toHaveText(email);
    const billingCountry = page.locator("//div[normalize-space()='Billing Address']/following-sibling::p[2]");
    await expect(billingCountry).toContainText("India");
    
    //checking delivery email and country in ordersummary page
    const deliveryEmail = page.locator("//div[normalize-space()='Delivery Address']/following-sibling::p[1]");
    await expect(deliveryEmail).toHaveText(email);
    const deliveryCountry = page.locator("//div[normalize-space()='Delivery Address']/following-sibling::p[2]");
    await expect(deliveryCountry).toContainText("India");
    

})