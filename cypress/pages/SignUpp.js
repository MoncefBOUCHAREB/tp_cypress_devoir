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
        this.elements.Nom().type(n)
    }
    SetEmail(e){
        this.elements.Email().type(e)
    }
    CliqueSignUp2(){
        this.elements.SignUp2().click()
    }
    CocherMR(){
        this.elements.Mr().check()
    }
    Setpassword(t){
        this.elements.password().type(t)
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
    SetFirstName(f){ this.elements.FirstName().type(f) 
    }
    SetLastName(l){ 
        this.elements.LastName().type(l) 
    }
    SetAddress(a){ 
        this.elements.Address().type(a) 
    }
    SetCountry(c){
    this.elements.Country().select(c, { force: true })
    }
    SetState(s){ 
        this.elements.State().type(s) 
    }
    SetCity(c){ 
    this.elements.City().should('be.enabled').type(c) 
    }
    SetZipcode(z){ 
        this.elements.Zipcode().type(z) 
    }
    SetNumero(n){ 
        this.elements.Numero().type(n) 
    }
    CliqueCreateAccount(){ 
        this.elements.CreateAccount().click() 
    }
}
export default new SignUpPage()