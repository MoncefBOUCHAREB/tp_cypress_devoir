///<reference types="cypress"/>
class LoginPage{
    elements={
        Email :()=> cy.get('[data-qa="login-email"]'),
        Password :()=> cy.get('[data-qa="login-password"]'),
        Login :()=> cy.get('[data-qa="login-button"]'),
    }

SetEmail(u){
    this.elements.Email().should('be.enabled').type(u,{force:true})
}

SetPassword(p){
    this.elements.Password().should('be.enabled').type(p,{force:true})
}
CliqueLogin(){
    this.elements.Login().click()
}

}
export default new LoginPage()