
class Login {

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

    fieldsifremiunuttum(){

    cy.get('.flex-wrap > .text-gray').should("be.visible");

    }

    fieldcheckbox(){

   cy.get('.input-checkbox').should("be.visible");


    }

    

      fieldkayitol(){

      cy.get('#register-btn-322').should("be.visible");


      }



       fieldgirissyap(){

   cy.get('#login-btn-322').should("be.visible").click();


    }

    clickcarpi(){

      cy.get('#header-header-panel-close > .ti-close').click();
    }









    
}

export default new Login();
