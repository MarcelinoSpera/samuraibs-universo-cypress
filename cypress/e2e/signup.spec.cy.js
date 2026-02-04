import signupPage from '../support/pages/signup'
import signup from '../support/pages/signup'



//describe organiza as suites de testes
describe('Cadastro', function () {


    //cria contextos que já tem um setup de teste (before)
    context('Quando o usuário é novo', function () {
        const user = {
            name: 'Marcelino Spera',
            email: 'marcelino.spera@gmail.com',
            password: 'pwd123'
        }

        before(function () {
            cy.task('removeUser', user.email)
                .then(function (result) {
                    console.log(result)
                })
        })

        it('deve cadastrar com sucesso', function () {
            signupPage.go()
            signupPage.form(user)
            signupPage.submit()
            signupPage.toast.shouldHaveText('Agora você se tornou um(a) Samurai, faça seu login para ver seus agendamentos!')
        })
    })


    context('Quando o e-mail já está cadastrado', function () {
        const user = {
            name: 'José',
            email: 'jose@samuraibs.com',
            is_provider: true,
            password: 'pwd123'
        }

        before(function () {
            cy.task('removeUser', user.email)
                .then(function (result) {
                    console.log(result)

                })

            cy.request(
                'POST',
                'http://localhost:3333/users',
                user
            ).then(function (Response) {
                expect(Response.status).to.eq(200)
            })

        })


        it('Email já cadastrado para outro usuário.', function () {
            signupPage.go()
            signupPage.form(user)
            signupPage.submit()
            signupPage.toast.shouldHaveText('Email já cadastrado para outro usuário.')

        })

    })


    context('Quando o e-mail é incorreto', function () {
        const user = {
            name: 'Elizabeth Olsen',
            email: 'liza.yahoo.com',
            password: 'pwd123'
        }

        it('deve exibir a mensagem de alerta', function () {
            signupPage.go()
            signupPage.form(user)
            signupPage.submit()
            signupPage.alertHaveText('Informe um email válido')
        })

    })


    context('Quando a senha é muito curta', function () {

        const passwords = ['1', '2b', 'ab1', 'abc3', 'acb#1']

        beforeEach(function () {
            signupPage.go()
        })

        passwords.forEach(function (p) {
            it('não deve cadastrar com a senha: ' + p, function () {

                const user = { name: 'Jason Friday', email: 'Jason@hotmail.com', password: p }

                signupPage.form(user)
                signupPage.submit()

            })
            afterEach(function () {
                signupPage.alertHaveText('Pelo menos 6 caracteres')
            })

        })




    })


    context('Quando não preencho nenhum dos campos', function () {

        const alertMessages = [
            'Nome é obrigatório',
            'E-mail é obrigatório',
            'Senha é obrigatória'
        ]

        beforeEach(function () {
            signupPage.go()
            signupPage.submit()
        })

        alertMessages.forEach(function (alert) {
            it('deve exibir' + alert.toLowerCase(), function () {
                signupPage.alertHaveText(alert)
            })
        })

    })

})
