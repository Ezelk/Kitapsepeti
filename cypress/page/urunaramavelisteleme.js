
class urunaramavelisteleme {

  navigateUrl() {
    cy.visit("https://www.kitapsepeti.com/");
  }

  girislinkeposta() {
    // Overlay varsa kaldır
    cy.get('.ccp---nb-interstitial-overlay').then($overlay => {
      if ($overlay.length) {
        cy.wrap($overlay).invoke('remove');
      }
    });

    // Butona tıklama
    cy.get('.member-login-btn').click();
  }


   popupgorunmesi(){
  cy.get('#header-login-type-email').should("be.visible");

   }

    fieldeposta(eposta){
   cy.get('#header-email').should("be.visible").click().type(eposta);
   

    }
    fieldsifre(sifre){
    cy.get('#header-password').should("be.visible").click().type(sifre);
 }

       fieldgirissyap(){

   cy.get('#login-btn-322').should("be.visible").click();


    }

    clickcarpi(){

      cy.get('#header-header-panel-close > .ti-close').click();
    }

      

     aramakutusutikla(){
      cy.get('[name="q"]').click();


     }


     aramabox(urun){

    cy.get('[name="q"]').type(urun).should('have.value', 'kitap');
    }



     arabuton(){

        cy.get('#live-search-btn').click();
     }
    


yonlendirmearama(){

      

      cy.url().should('include', '/arama');

     } 

     


     urunlistesi(){
        cy.get('#catalog362').should('have.length.greaterThan', 0);
     }

    aramakutusundansilme(){
        cy.get('input[name="search"]').should('have.value', '');

    }









}

export default new urunaramavelisteleme();




