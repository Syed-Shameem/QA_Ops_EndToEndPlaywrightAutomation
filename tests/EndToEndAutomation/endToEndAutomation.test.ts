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
    //for xpath it will be like //div[@class = 'card-body']
    const products = page.locator(".card-body");
    //intially declare our product name we can use it for comaprision inside the loop
    const product_Name = "ZARA COAT 3";
    //getting product count so we can use it for length of iteration i.e till how many iterate
    const itemCount = await products.count();
    for(let i = 0; i<itemCount; i++){
        //now we are locating the item using products as it contains all items including view and cart
        //here we are followed by that nth(i) our iteration will be passed then use locator to locator
        //to locate particular text by giving only that locator as we'll give for table.locator("tr") directly
        //for xpath we need to give 'h5/b' for css we can give 'b' directly
        //then compare with our product name and click the add to cart for that particular item
        if(await products.nth(i).locator("b").textContent() === product_Name){
            //as text is present we are directly passing it in our locator 
           await products.nth(i).locator("text = Add To Cart").click();
           break;
        }
    }

    //locating and clicking cart button to go to cart page
    //xpath is //button[contains(@routerlink,'cart')] and css is [routerlink*= 'cart']
    await page.locator("[routerlink*= 'cart']").click();
    //now we are locating our item in the cart page to check our added item is present
    //using xpath --> //h3[text() = 'ZARA COAT 3'] 
    //Here we are going to use css+playwright filter "h3",{hasText : "ZARA COAT 3"} 
    //h3 will get all the elements in that we filtering and getting particular text using hasText
    //if we use isVisible() method as it does not has autowait we need to amange it using below step
    //i.e we need to wait for atleast first list i.e first product to be listed if not we can use 
    //tobeVisible assertion it has inbuild autowait
    //await page.locator("div li").first().waitFor();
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
    //selecting country in dropdown
    //Locate the text box and pass our value here when we use fill it will fill all values instantly
    //bu when we do that we are not seeing dropdwon option and options are only avialable only when we type
    //character by character like 'i' 'n' 'd' for that we got a method call pressSequentially
    //pressSequentially() --> to send keys sequentially sometimes application may be close so its
    //best practice to always use it with delay {delay: 150} That means it enters  
    // i → (delay 150 ms) → enters n → (delay 150 ms) → enters d
    await page.locator("[placeholder = 'Select Country']").pressSequentially("ind",{delay: 150});
    //after this suggestions will come but it takes some time for sugeestion to come so we are gonna wait
    //there .ta-results css has all the options or suggestions listed after we have typed we are waiting 
    //for this to appear  
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    //as our dropdown contains all the suggestions we are going to iterate through this to select our option
    //first locate the buttons then get count so that we can say the length of iteration
    const dropdownCount = await dropdown.locator("button").count();
    for(let i = 0; i<dropdownCount; i++){
        //here we have added nth(i) after our before but previously for above code we have did it before
        //because the earlier already had three options but this one has i.e dropdown has it like as list
        //so we are saying using that dropdwon locate the button in that take text based on position
       const ourOption = await dropdown.locator("button").nth(i).textContent();
       //our text displayed in the UI has space like " India" you can either give like this 
       //or we can use trim to remove extra space textContent will return either text or null if its
       //null and when we perform trim it will result in error so that we are giving '?'
       if(ourOption?.trim() === "India"){
          await dropdown.locator("button").nth(i).click();
          break;
       }
       
    }
    //Asserting our email present in greyedout text which is not editable this is the eamil we used to login
    //xpath --> //label[text() = 'syed989@gmail.com'] css --> .user__name label 
    //here parent is .user_name and child is label we are traversing from parent to child
    //as we have already stored our email we are calling it 
    await expect(page.locator(".user__name label")).toHaveText(email);

    //locating and clicking placeorder button
    //if class = "btnn action__submit ng-star-inserted" that means there are 3 classes if it splitted by space
    //btn is one class followed by action__submit is one class and ng-star-inserted is another class
    await page.locator(".action__submit").click();

    
    //ThankYou for orders page
    //assert whether this text 'ThankYou for orders page' is displaying
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    //getting the orderid and print it
    //as our order id has delimieter and space we can use replace along with regular expression 
    // to remove delimiter and we can use trim to remove extra space
    //syntax --> string.replace(searchValue, replaceValue) --> textContent().replace(/\|/g,"")
    //here all regular expression will be within / / and we are going ot find the lieteral here its |
    //we are using backslash on | to escape like \| then g is global which will find all '|' in our value
    //then we are replacing it with empty string  
    //order history page order id  and as textContent returns string or null we are using 
    //?? Nullish Coalescing Operator in TypeScript/JavaScript. its synatx is value ?? defaultValue
    //It means:If value is null or undefined, use defaultValue. Otherwise, use value.
    //here textContent returns string | null if its string it does nothing 
    //if it null it takes default value here it is empty string "" so our value will never be nul
    const orderID = 
    (await page.locator(".em-spacer-1 .ng-star-inserted").textContent())?.replace(/\|/g,"").trim() ?? "";
    console.log(orderID);

    //Orders history 
    //Checking whether our orderid is there in orders histrory and viewing our order
    //Locating and clicking orders button
    await page.locator("button[routerlink*= 'myorders']").click();

    //Waiting for table to get listed as count doesnt have autowait when we directly give count
    //it wont wait for table and return us couunt as 0 which results in script not executing properly
    await page.locator("table tbody").waitFor();

    //Here we got a table and all our details are listed 
    //here we are going to get the tbody in which we have tr 
    const rows = page.locator("table tbody tr");
    const rowsCount = await rows.count();
    for(let i = 0; i<rowsCount; i++){
        
       //get the first row in that get the first column text
       //rows contain all rows then in that using nth(i) to current row 
       //then using that in current current locating our first column 
       //and first column elments are under 'th' tag we are using that in that getting the order id
       const rowOrderId = (await rows.nth(i).locator("th").textContent())?.trim() ?? ""; 
       //here we are using includes to check if our orderid contains rowOrderID
       //we can als use === to check as we have removed the delimiter
       if(orderID.includes(rowOrderId)){
        //here in that current which has order id we are locating view button and clicking it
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