class ValidarCadastro {
    validarNome(nome){
        const regex = /^.{3,}$/

        if (regex.test(nome) == false){
            console.log("Erro, o nome de usuário deve ter pelo menos três caracteres")
        }else{
            console.log(`Nome "${nome}" aceito.`)
        }
    }

    validarEmail(email){
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (regex.test(email) == false){
            console.log("Email inválido.")
        }else{
            console.log("Email valído.")
        }
    }

    validarSenha(senha){
        const regex = /^.{8,}$/

        if (regex.test(senha) == false){
            console.log("Sua senha deve conter no minimo 8 caracteres.")
        }else{
            console.log("Senha definida.")
        }
    }
}

let nomeUsu = new ValidarCadastro()
nomeUsu.validarNome("SAS")

let emailUsu = new ValidarCadastro()
emailUsu.validarEmail("samuel.pereira2@ifms.edu.br")

let senhaUsu = new ValidarCadastro()
senhaUsu.validarSenha("04101218")