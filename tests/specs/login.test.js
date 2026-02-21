const { Builder } = require("selenium-webdriver");
const LoginAction = require("../actions/login.action");
// const SharingAction = require("../actions/sharing.action");
const LoginPage = require("../pageobjects/login.page");
const {
    compareScreenshot,
} = require("../../utilities/visual_regression.helper");
const chrome = require("selenium-webdriver/chrome");

describe("Login", () => {
    let driver;
    let loginAction;
    // let sharingAction;

    beforeEach(async () => {
        driver = await new Builder().forBrowser("chrome").build();
        loginAction = new LoginAction(driver);
        // sharingAction = new SharingAction(driver);
        await loginAction.openLoginPage("https://www.saucedemo.com/");
    });

    it("should login with valid credentials", async () => {
        await loginAction.inputUsername("standard_user");
        await loginAction.inputPassword("secret_sauce");
        await loginAction.clickLoginButton();
        await loginAction.assertLoginSuccess();

        // await sharingAction.fullPageScreenshot("login_success");
        await compareScreenshot(driver, "login_success", 10);
    });

    it("should login with invalid credentials", async () => {
        await loginAction.inputUsername("user");
        await loginAction.inputPassword("password");
        await loginAction.clickLoginButton();
        await loginAction.assertLoginFailed(
            "Epic sadface: Username and password do not match any user in this service",
        );

        // await sharingAction.fullPageScreenshot("login_invalid_credentials");
        await compareScreenshot(driver, "login_invalid_credentials");
    });

    it("should login with invalid username", async () => {
        await loginAction.inputUsername("invalid_user");
        await loginAction.inputPassword("secret_sauce");
        await loginAction.clickLoginButton();
        await loginAction.assertLoginFailed(
            "Epic sadface: Username and password do not match any user in this service",
        );

        await compareScreenshot(driver, "login_invalid_username");
    });

    it("should login with wrong password", async () => {
        await loginAction.inputUsername("standard_user");
        await loginAction.inputPassword("wrong_password");
        await loginAction.clickLoginButton();
        await loginAction.assertLoginFailed(
            "Epic sadface: Username and password do not match any user in this service",
        );

        await compareScreenshot(driver, "login_wrong_password");
    });

    it("should login with empty credentials", async () => {
        await loginAction.inputUsername("standard_user");
        await loginAction.clickLoginButton();
        await loginAction.assertLoginFailed(
            "Epic sadface: Password is required",
        );

        // await sharingAction.fullPageScreenshot("login_empty_password");
        // await sharingAction.partialScreenshot(
        //     LoginPage.errorMessage,
        //     "login_empty_password_partial",
        // );
        await compareScreenshot(driver, "login_empty_password");
    });

    it("should login with locked out user", async () => {
        await loginAction.inputUsername("locked_out_user");
        await loginAction.inputPassword("secret_sauce");
        await loginAction.clickLoginButton();
        await loginAction.assertLoginFailed(
            "Epic sadface: Sorry, this user has been locked out.",
        );

        await compareScreenshot(driver, "login_locked_user");
    });

    afterEach(async () => {
        await driver.quit();
    });
});
