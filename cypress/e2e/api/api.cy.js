// automationexercise.com não retorna Content-Type: application/json,
// então o Cypress não parseia o body automaticamente
const parseBody = (response) =>
    typeof response.body === 'string'
        ? JSON.parse(response.body)
        : response.body

describe('API - Automation Exercise', () => {

    // A01 - GET /api/productsList
    it('A01 - GET productsList deve retornar lista de produtos', () => {
        cy.request({
            method: 'GET',
            url: '/api/productsList'
        }).then((response) => {
            const body = parseBody(response)

            expect(response.status).to.eq(200)
            expect(body.responseCode).to.eq(200)
            expect(body.products).to.be.an('array')
            expect(body.products.length).to.be.greaterThan(0)
        })
    })

    // A02 - GET /api/brandsList
    it('A02 - GET brandsList deve retornar lista de marcas', () => {
        cy.request({
            method: 'GET',
            url: '/api/brandsList'
        }).then((response) => {
            const body = parseBody(response)

            expect(response.status).to.eq(200)
            expect(body.responseCode).to.eq(200)
            expect(body.brands).to.be.an('array')
            expect(body.brands.length).to.be.greaterThan(0)
        })
    })

    // A03 - POST /api/searchProduct com parâmetro válido
    it('A03 - POST searchProduct deve retornar produtos encontrados', () => {
        cy.request({
            method: 'POST',
            url: '/api/searchProduct',
            form: true,
            body: {
                search_product: 'dress'
            }
        }).then((response) => {
            const body = parseBody(response)

            expect(response.status).to.eq(200)
            expect(body.responseCode).to.eq(200)
            expect(body.products).to.be.an('array')
            expect(body.products.length).to.be.greaterThan(0)
        })
    })

    // A04 - POST /api/searchProduct sem parâmetro
    it('A04 - POST searchProduct sem parâmetro deve retornar erro 400', () => {
        cy.request({
            method: 'POST',
            url: '/api/searchProduct',
            form: true,
            body: {}
        }).then((response) => {
            const body = parseBody(response)

            expect(response.status).to.eq(200)
            expect(body.responseCode).to.eq(400)
            expect(body.message).to.include('search_product')
        })
    })

    // A05 - POST /api/createAccount
    it('A05 - POST createAccount deve criar uma conta com sucesso', () => {
        cy.fixture('user').then((user) => {
            cy.request({
                method: 'POST',
                url: '/api/createAccount',
                form: true,
                body: {
                    name: user.name,
                    email: `api_${Date.now()}@test.com`,
                    password: user.password,
                    firstname: user.firstName,
                    lastname: user.lastName,
                    address1: user.address,
                    country: user.country,
                    state: user.state,
                    city: user.city,
                    zipcode: user.zipcode,
                    mobile_number: user.mobile
                }
            }).then((response) => {
                const body = parseBody(response)

                expect(response.status).to.eq(200)
                expect(body.responseCode).to.eq(201)
                expect(body.message).to.eq('User created!')
            })
        })
    })

    // A06 - POST /api/verifyLogin com credenciais válidas
    it('A06 - POST verifyLogin com credenciais válidas deve autenticar', () => {
        cy.fixture('user').then((user) => {
            cy.request({
                method: 'POST',
                url: '/api/verifyLogin',
                form: true,
                body: {
                    email: user.email,
                    password: user.password
                }
            }).then((response) => {
                const body = parseBody(response)

                expect(response.status).to.eq(200)
                expect(body.responseCode).to.eq(200)
                expect(body.message).to.eq('User exists!')
            })
        })
    })

    // A07 - POST /api/verifyLogin com credenciais inválidas
    it('A07 - POST verifyLogin com credenciais inválidas deve retornar erro', () => {
        cy.request({
            method: 'POST',
            url: '/api/verifyLogin',
            form: true,
            body: {
                email: 'invalid@test.com',
                password: 'wrongpassword'
            }
        }).then((response) => {
            const body = parseBody(response)

            expect(response.status).to.eq(200)
            expect(body.responseCode).to.eq(404)
            expect(body.message).to.eq('User not found!')
        })
    })

    // A08 - DELETE /api/deleteAccount
    it('A08 - DELETE deleteAccount deve remover a conta criada', () => {
        const email = `api_delete_${Date.now()}@test.com`

        cy.fixture('user').then((user) => {
            cy.request({
                method: 'POST',
                url: '/api/createAccount',
                form: true,
                body: {
                    name: user.name,
                    email,
                    password: user.password,
                    firstname: user.firstName,
                    lastname: user.lastName,
                    address1: user.address,
                    country: user.country,
                    state: user.state,
                    city: user.city,
                    zipcode: user.zipcode,
                    mobile_number: user.mobile
                }
            }).then(() => {
                cy.request({
                    method: 'DELETE',
                    url: '/api/deleteAccount',
                    form: true,
                    body: { email, password: user.password }
                }).then((response) => {
                    const body = parseBody(response)

                    expect(response.status).to.eq(200)
                    expect(body.responseCode).to.eq(200)
                    expect(body.message).to.eq('Account deleted!')
                })
            })
        })
    })

    // A09 - PUT /api/updateAccount
    it('A09 - PUT updateAccount deve atualizar dados da conta', () => {
        const email = `api_update_${Date.now()}@test.com`

        cy.fixture('user').then((user) => {
            cy.request({
                method: 'POST',
                url: '/api/createAccount',
                form: true,
                body: {
                    name: user.name,
                    email,
                    password: user.password,
                    firstname: user.firstName,
                    lastname: user.lastName,
                    address1: user.address,
                    country: user.country,
                    state: user.state,
                    city: user.city,
                    zipcode: user.zipcode,
                    mobile_number: user.mobile
                }
            }).then(() => {
                cy.request({
                    method: 'PUT',
                    url: '/api/updateAccount',
                    form: true,
                    body: {
                        name: 'Updated Name',
                        email,
                        password: user.password,
                        firstname: 'Updated',
                        lastname: user.lastName,
                        address1: user.address,
                        country: user.country,
                        state: user.state,
                        city: user.city,
                        zipcode: user.zipcode,
                        mobile_number: user.mobile
                    }
                }).then((response) => {
                    const body = parseBody(response)

                    expect(response.status).to.eq(200)
                    expect(body.responseCode).to.eq(200)
                    expect(body.message).to.eq('User updated!')
                })
            })
        })
    })

    // A10 - Schema validation
    it('A10 - Schema validation de productsList deve ter estrutura correta', () => {
        cy.request({
            method: 'GET',
            url: '/api/productsList'
        }).then((response) => {
            const body = parseBody(response)
            const product = body.products[0]

            expect(product).to.have.all.keys('id', 'name', 'price', 'brand', 'category')
            expect(product.id).to.be.a('number')
            expect(product.name).to.be.a('string')
            expect(product.price).to.be.a('string')
            expect(product.brand).to.be.a('string')
            expect(product.category).to.be.an('object')
        })
    })

})
