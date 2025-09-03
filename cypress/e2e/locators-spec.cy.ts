describe('Locators Demo Spec', () => {
    /*it('types the email and password into login form', () => {
        cy.visit('https://www.linkedin.com/login?fromSignIn=true&trk=guest_homepage-basic_nav-header-signin')
        cy.get('#username').type('John@example.com')
        cy.get('#password').type('John123')
    })*/

    it('types the email and password into login form', () => {
        cy.visit('https://en.wikipedia.org/w/index.php?title=Special:UserLogin&returnto=Login')
        cy.get('#wpName1').type('John@example.com')
        cy.get('#wpPassword1').type('John123')
    })
    /*it('locates search input field by css', ()=>{
        cy.visit('https://www.google.co.in/')
        //cy.get('.gLFyf').type('simplilearn')
        //cy.get('textarea[name="q"]').type('simplilearn');
        cy.get('textarea[class="gLFyf"]').type('simplilearn');
})*/
})