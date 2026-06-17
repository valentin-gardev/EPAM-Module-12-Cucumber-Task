
class loginPageComponents {
    
    get emailContainter() {
        return $('.mb-3 [data-test="email"]')
    };

    get passwordContainter() {
        return $('.mb-3 [data-test="password"]')
    };

    get loginButton() {
        return $('.mb-3 [data-test="login-submit"]')
    };
    
    get allertWindow() {
        return $('.alert alert-danger')
    };
};

module.exports = loginPageComponents