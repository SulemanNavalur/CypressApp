class LoginPage{
    
    visit(){
        cy.visit('https://newsapi.org/login')
    }

    fillEmail(value:any){
        const field = cy.get('input[name="Email"]');
        field.clear();
        field.type(value);
        return this;
    }

    fillPassword(value: any){
        const field = cy.get('input[name="Password"]');
        field.clear();
        field.type(value); 
        return this;
    }

    submit(){
        const button = cy.get('button');
        button.click();
        //cy.contains("Logged in successfully.")
        cy.contains("The password entered doesn't match the one on file for that email address.")
    }
}

export default LoginPage;