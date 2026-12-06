///<reference types="cypress"/>
import SignUpPage from "../pages/SignUpp.js"
import LoginPage from "../pages/LoginPage.js"

describe("Sign Up",()=>{
    const m = Math.floor(Math.random() * 10000)
    const email = "moncef" + m + "@gmail.com"
    beforeEach(()=>{
        cy.visit("https://automationexercise.com/")
        SignUpPage.ClickSignUp()
    })

     it("Sign Up seccessfull",{ tags: ["@smoke", "@TNR", "@REG"] },()=>{
        SignUpPage.SetNom("abcd1000")
        SignUpPage.SetEmail(email)
        SignUpPage.CliqueSignUp2()
        cy.url().should('include',"/signup")
        SignUpPage.CocherMR()
        SignUpPage.Setpassword("Test@1234")
        SignUpPage.SetDay("1")
        SignUpPage.SetMonth("February")
        SignUpPage.SetYear("2000")
        //SignUpPage.CocherOffers()
        SignUpPage.SetFirstName("Amine")
        SignUpPage.SetLastName("Test")
        SignUpPage.SetAddress("10 rue de Paris")
        SignUpPage.SetCountry("Canada")
        SignUpPage.SetState("Quebec")
        SignUpPage.SetCity("Montreal")
        SignUpPage.SetZipcode("H2X1Y4")
        SignUpPage.SetNumero("0612345678")
        SignUpPage.CliqueCreateAccount()
        cy.url().should('include','/account_created')
        cy.get('[data-qa="account-created"]').should("contain", "Account Created!")
     })
        it("Login avec compte existant",{tags:"@TNR"},() => {
        LoginPage.SetEmail(email)
        LoginPage.SetPassword("Test@1234")
        LoginPage.CliqueLogin()
        cy.contains("Logged in as").should("contain", "abcd1000")

     })

     it("email deja existe",{tags:"@REG"},() => {
        SignUpPage.SetNom("abcd1000")
        SignUpPage.SetEmail(email)
        SignUpPage.CliqueSignUp2()
        cy.get(".signup-form p").should("contain", "Email Address already exist!")
    })
})