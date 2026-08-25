import { Before, After, BeforeStep, AfterStep, Status } from '@cucumber/cucumber';
import { POManager } from '../../pageObjects/POManager';
import { chromium } from '@playwright/test';

// Runs before each scenario
// Creates browser, context, page and POManager
Before( {timeout: 100 * 1000}, async function () {

    this.browser = await chromium.launch({
        headless: false
    });

    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    // Create POManager using the current page
    // and make it available to all steps through "this"
    this.poManager = new POManager(this.page);
});

// Runs before every step
BeforeStep(async function () {

    // Add step-level setup if required
});

// Runs after every step
// Takes screenshot if the step fails
AfterStep(async function ({ result }) {

    if (result.status === Status.FAILED) {

        await this.page.screenshot({
            path: 'screenshot1.png'
        });
    }
});

// Runs after each scenario
// Closes the browser created in Before
After(async function () {

    await this.browser?.close();
});