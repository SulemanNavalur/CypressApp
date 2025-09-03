describe('Google Search', ()=>{

    beforeEach(()=>{
        cy.visit('https://www.google.co.in')
    })

    it('Should Contain Simplilearn Title', ()=>{ 
        cy.get('textarea[name="q"]').type('Simplilearn').type('{enter}')
        cy.contains("Simplilearn | Online Courses - Bootcamp & Certification Platform")
    })

    it('Should Contain easily and create in Title', ()=>{ 
        cy.get('textarea[name="q"]').type('Cypress').type('{enter}')
        cy.contains("With Cypress, you can easily create test")
    })
}) 