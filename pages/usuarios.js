const main = document.querySelector("main")


async function buscarUsuarios() {
  const users = await fetch("https://backend-sooty-beta-90.vercel.app/").then((response) => response.json())

  users.map(user => {
    main.innerHTML += `
      <section>
        <h3>Nome: ${user.name}</h3>
        <p>Idade: ${user.age} anos</p>
        <p>E-mail: ${user.email}</p>
      </section>
    `
  })
}