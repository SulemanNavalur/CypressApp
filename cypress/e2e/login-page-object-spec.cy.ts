import LoginPage from './LoginPage';

describe('Login Test', ()=>{
    it("should login with email and password", ()=>{
        const login = new LoginPage();
        login.visit();
        login.fillEmail('john@example.com');
        login.fillPassword('john123');
        login.submit();
    })
})