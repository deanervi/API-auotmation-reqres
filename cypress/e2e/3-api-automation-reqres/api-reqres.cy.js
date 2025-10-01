describe('API test reqres.in', () => {

    it('GET - List Users', () => {
        cy.request('GET', 'https://reqres.in/api/users?page=2')
        .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.data).to.have.length(6)
        })
    })

    it('GET - Single User', () => {
        cy.request('GET', 'https://reqres.in/api/users/2')
        .then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.data).to.have.property('id', 2)
        })
    })

    it('GET - Single User Not Found', () => {
        cy.request({
        method: 'GET',
        url: 'https://reqres.in/api/users/23',
        failOnStatusCode: false
        }).then((response) => {
        expect(response.status).to.eq(404)
        })
    })

    it('POST - Create User', () => {
        cy.request('POST', 'https://reqres.in/api/users', {
        name: 'Dea',
        job: 'Quality Assurance'
        }).then((response) => {
        expect(response.status).to.eq(201)
        expect(response.body).to.have.property('name', 'Dea')
        })
    })

    it('PUT - Update User', () => {
        cy.request('PUT', 'https://reqres.in/api/users/2', {
        name: 'Dea',
        job: 'Quality Assurance'
        }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('job', 'Quality Assurance')
        })
    })

    it('GET - Single Resource (ID 2)', () => {
        cy.request('GET', 'https://reqres.in/api/unknown/2')
        .then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.data).to.have.property('id', 2);
        });
    });

    it('DELETE - Delete User', () => {
        cy.request('DELETE', 'https://reqres.in/api/users/2')
        .then((response) => {
            expect(response.status).to.eq(204) // delete biasanya 204 no content
        })
    })
})
