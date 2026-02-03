
//Exemplo de abertura de uma pagina web
// describe('template spec', () => {
//   it('passes', () => {
//     cy.visit('https://example.cypress.io')
//   })
// })

//A O enderço foi comentado, pois foi adicionado no index.js
// it('webpage deve estar online',function(){
//   cy.visit('http://localhost:3000')

// })


it('webpage deve estar online',function(){
  cy.visit('/')

cy.title()
.should('eq', 'Samurai Barbershop by QAninja')

})
