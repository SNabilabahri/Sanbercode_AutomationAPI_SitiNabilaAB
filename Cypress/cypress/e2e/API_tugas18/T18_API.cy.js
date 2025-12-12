describe("API Testing Reqres.in dengan Cypress", () => {
    const apiKey = "reqres_e5f5bb30794f4237b84ebc7d679b619a" // tambahkan API key
    const baseUrl = "https://reqres.in/api"
  
    it("GET - List Users", () => {
      cy.request({
        method: "GET",
        url: `${baseUrl}/users?page=2`,
        headers: { "x-api-key": apiKey }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("data")
        expect(response.body.data).to.be.an("array")
        cy.log("GET berhasil, total user: " + response.body.data.length)
      })
    })
  
    it("POST - Create User", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/users`,
        headers: { "x-api-key": apiKey },
        body: {
          name: "morpheus",
          job: "leader"
          },
      }).then((response) => {
        expect(response.status).to.eq(201);
        expect(response.body).to.have.property("name", "morpheus")
        expect(response.body).to.have.property("job", "leader")
        cy.log("User berhasil dibuat")
      })
    })
  
    it("PUT - Update User", () => {
      cy.request({
        method: "PUT",
        url: `${baseUrl}/users/2`,
        headers: { "x-api-key": apiKey },
        body: {
          name: "Buzz",
          job: "Astronout"
        },
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("name", "Buzz")
        cy.log("User berhasil diupdate")
      })
    })
  
    it("DELETE - Remove User", () => {
      cy.request({
        method: "DELETE",
        url: `${baseUrl}/users/2`,
        headers: { "x-api-key": apiKey }
      }).then((response) => {
        expect(response.status).to.eq(204)
        cy.log("User berhasil dihapus (204 No Content)")
      })
    })
  
    it("POST - Register Successful", () => {
      cy.request({
        method: "POST",
        url: `${baseUrl}/register`,
        headers: { "x-api-key": apiKey },
        body: {
          email: "eve.holt@reqres.in",
          password: "pistol"
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property("id");
        expect(response.body).to.have.property("token");
        cy.log("Register berhasil, token: " + response.body.token);
      });
    });

    it("POST - Login Successful", () => {
      cy.request({
        method: 'POST',
        url: 'https://reqres.in/api/login',
        headers: {
          'x-api-key': apiKey   // tambahkan API key
        },
        body: {
          email: "eve.holt@reqres.in",
          password: "cityslicka"
        }
      }).then((response) => {
        expect(response.status).to.eq(200) // seharusnya sukses
        expect(response.body).to.have.property("token")
        cy.log("Token: " + response.body.token)
      })
    })
})