///<reference types="cypress"/>
class SignUpPage{
    elements={
        SignUp1 :()=>cy.get(".fa.fa-lock"),
        Nom :()=> cy.get('[data-qa="signup-name"]'),
        Email :()=> cy.get('[data-qa="signup-email"]'),
        SignUp2 :()=> cy.get('[data-qa="signup-button"]'),
        Mr :()=>cy.get("#id_gender1"),
        password :()=>cy.get("#password"),
        day :()=>cy.get("#days"),
        Month :()=>cy.get("#months"),
        Year :()=>cy.get("#years"),
        FirstName :()=> cy.get('[data-qa="first_name"]'),
        LastName :()=>cy.get('[data-qa="last_name"]'),
        Address :()=> cy.get('[data-qa="address"]'),
        Country :()=> cy.get('[data-qa="country"]'),
        State : ()=>cy.get('[data-qa="state"]'),
        City        :()=> cy.get('[data-qa="city"]'),
        Zipcode :()=> cy.get('[data-qa="zipcode"]'),
        Numero :()=> cy.get('[data-qa="mobile_number"]'),
        CreateAccount : ()=>cy.get('[data-qa="create-account"]')

    }
    ClickSignUp(){
        this.elements.SignUp1().click()
    }
    SetNom(n){
    this.elements.Nom().should('be.enabled').type(n)
    }
    SetEmail(e){
    this.elements.Email().should('be.enabled').type(e)
    }
    CliqueSignUp2(){
        this.elements.SignUp2().click()
    }
    CocherMR(){
        this.elements.Mr().check()
    }
    Setpassword(t){
        this.elements.password().should('be.enabled').type(t)
    }
    SetDay(d){ 
        this.elements.day().select(d, { force: true }) 
    }
    SetMonth(m){ 
        this.elements.Month().select(m, { force: true }) 
    }
    SetYear(y){ 
        this.elements.Year().select(y, { force: true }) 
    }
    /*CocherNewsletter(){ 
        this.elements.Newsletter().check() 
    }*/
    CocherOffers(){ this.elements.Offers().check() 
    }
    SetFirstName(f){ this.elements.FirstName().should('be.enabled').type(f) 
    }
    SetLastName(l){ 
        this.elements.LastName().should('be.enabled').type(l) 
    }
    SetAddress(a){ 
        this.elements.Address().should('be.enabled').type(a) 
    }
    SetCountry(c){
    this.elements.Country().should('be.enabled').select(c, { force: true })
    }
    SetState(s){ 
        this.elements.State().should('be.enabled').type(s) 
    }
    SetCity(c){ 
    this.elements.City().should('be.enabled').type(c) 
    }
    SetZipcode(z){ 
        this.elements.Zipcode().should('be.enabled').type(z) 
    }
    SetNumero(n){ 
        this.elements.Numero().should('be.enabled').type(n) 
    }
    CliqueCreateAccount(){ 
        this.elements.CreateAccount().click() 
    }
}
export default new SignUpPage()