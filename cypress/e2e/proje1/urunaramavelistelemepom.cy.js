import urunaramavelisteleme from '../../page/urunaramavelisteleme';

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('google_trackConversion')) {
    return false; // Bu hatayı görmezden gel
  }
});

describe('Login Olunabilirlik', () => {


it('tc01_Geçerli ve sistemde bulunan ürün adi ile arama yapilabilirlik', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta();
       urunaramavelisteleme.popupgorunmesi();
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
      urunaramavelisteleme.aramabox(expected.urun);
      urunaramavelisteleme.arabuton();
     


    });
  });


  it('tc02_Arama yapilinca,arama sayfasinin,ürünlerin yüklenebilirliği ve arama kutusunda silinebilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta();
       urunaramavelisteleme.popupgorunmesi();
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
       urunaramavelisteleme.aramakutusutikla();

       urunaramavelisteleme.aramabox(expected.urun);
       urunaramavelisteleme.arabuton();
      
      urunaramavelisteleme.yonlendirmearama();
      urunaramavelisteleme.urunlistesi();
      urunaramavelisteleme.aramakutusundansilme();


    });
  });






































































});
