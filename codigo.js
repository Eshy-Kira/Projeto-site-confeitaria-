
let usuario = prompt("1 - Cliente\n2 - Administrador");

let escolha_torta;
let pedido;
let central;

if(usuario == 1)
{
    central = prompt("1 - Cardápio\n" +
                     "2 - Fazer pedido\n" +
                     "3 - Visualizar pedidos feitos");

    if(central == 1)
    {
        escolha_torta = prompt("1 - Formato\n" +
                               "2 - Tamanho\n" +
                               "3 - Massa\n" +
                               "4 - Recheio\n" +
                               "5 - Adicionais");

    }

    if(central == 2)
    {
        pedido = prompt("1 - Formato\n" +
                        "2 - Tamanho\n" +
                        "3 - Massa\n" +
                        "4 - Recheio\n" +
                        "5 - Adicionais");

        if(pedido == 1)
        {
            alert("Escolheu formato");
        }

        if(pedido == 2)
        {
            alert("Escolheu tamanho");
        }

        if(pedido == 3)
        {
            alert("Escolheu massa");
        }

        if(pedido == 4)
        {
            alert("Escolheu recheio");
        }

        if(pedido == 5)
        {
            alert("Escolheu adicionais");
        }
    }

    if(central == 3)
    {
        alert("Visualizar pedidos feitos");
    }
}

console.log(usuario);
console.log(escolha_torta);
console.log(pedido);

class condimentos
{
    constructor(formato, tamanho, massa, recheio, trufada, frutas)
    {
        this.formato = formato;
        this.tamanho = tamanho;
        this.massa = massa;
        this.recheio = recheio;
        this.trufada = trufada;
        this.frutas = frutas;
    }
}
