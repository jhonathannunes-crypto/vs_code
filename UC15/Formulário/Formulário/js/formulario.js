function cadastrar() {
    // Lógica para cadastrar o usuário
    
    let nome = document.getElementById("nome").value; // Aqui você está obtendo o valor do campo de entrada com o ID "nome" e armazenando-o na variável "nome".
    let sobrenome = document.getElementById("sobrenome").value; // Aqui você está obtendo o valor do campo de entrada com o ID "sobrenome" e armazenando-o na variável "sobrenome".
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let Nascimento = document.getElementById("Nascimento").value;
    let telefone = document.getElementById("telefone").value;
    let estado = document.getElementById("estado").value;
    let obs = document.getElementById("obs").value;
    //let turno = document.getElementsByName("turno").value;
    //let interesses = document.getElementsByName("interesses").value;
    
    let turnoSelecionado = document.querySelector('input[name="turno"]:checked');// Aqui você está usando o método querySelector para selecionar o elemento de entrada do tipo radio que está marcado (checked) com o nome "turno". O resultado é armazenado na variável "turnoSelecionado".
    let turno = turnoSelecionado ? turnoSelecionado.value : "Não informado";
    
    let interesses = Array.from(document.querySelectorAll('input[name="interesses"]:checked')).map(checkbox => checkbox.value); // Aqui você está usando o método querySelectorAll para selecionar todos os elementos de entrada do tipo checkbox que estão marcados (checked) com o nome "interesses". Em seguida, você está convertendo a NodeList resultante em um array usando Array.from() e mapeando cada checkbox para seu valor usando o método map(). O resultado é armazenado na variável "interesses".





    alert("Itens cadastrados: " + nome + ", " + sobrenome + ", " + email + ", " + senha + ", " + Nascimento + ", " + telefone + ", " + estado + ", " + turno + ", " + interesses + ", " + obs); // Aqui você está exibindo um alerta com os valores dos campos de entrada que foram obtidos anteriormente. O alerta mostrará uma mensagem concatenando os valores das variáveis "nome", "sobrenome", "email", "senha", "Nascimento", "telefone", "estado", "turno", "interesses" e "obs".


}