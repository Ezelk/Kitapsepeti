import Login from '../../page/Login';

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('google_trackConversion')) {
    return false; // Bu hatayı görmezden gel
  }
});

describe('Login Olunabilirlik', () => {
  it('tc03_Kullanicinin başarili sekilde giriş yapip, anasayfaya yönlendirilebilirliği', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.popupgorunmesi();
      Login.fieldeposta(expected.eposta);
      Login.fieldsifre(expected.sifre);
      Login.fieldgirissyap();
      Login.clickcarpi();
    });
  });
});
