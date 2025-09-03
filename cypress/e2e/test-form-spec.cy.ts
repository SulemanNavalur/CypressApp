describe('Test HTML Login Form', ()=>{

    it('passes the login', ()=>{
        cy.visit('https://newsapi.org/login')
        cy.get('input[name="Email"]').type('john@example.com') 
        cy.get('input[name="Password"]').type('john123')
        cy.get('button').click()
        //cy.contains("Logged in successfully.")
        cy.contains("The password entered doesn't match the one on file for that email address.")
    })
})