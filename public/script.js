var nome = prompt("Informe seu nome:");

var rMensal = Number;
while(isNaN(rMensal))
    rMensal = parseFloat(prompt("Informe sua renda mensal (apenas carcteres numéricos serão aceitos):"));

var nDespesas = Number;
while(isNaN(nDespesas))
    nDespesas = parseInt(prompt("Informe a quantidade de despesas a serem informadas (números menores que 1 serão considerados 1, e maiores que 5 serão considerados 5):"));
    
if (nDespesas < 1)
    nDespesas = 1;

if (nDespesas > 5)
    nDespesas = 5;

var soma = 0;

for (i=1; i<=nDespesas; i++)
{
    var despesa = Number;
    do 
        despesa = parseFloat (prompt(`Digite o valor da despesa ${i}`));
    while (isNaN(despesa));

    soma = soma + despesa;
}

var sobra = rMensal - soma;

if(soma > rMensal)
    var mensagem = "Atenção: Você gastou mais do que ganhou!";

else if (sobra >= 0.3 * rMensal)
    mensagem = "Ótimo: boa margem de sobra";

else
    mensagem = "Ok: dá para melhorar a sobra";

console.log ("Nome: " + (nome));
console.log ("Renda mensal: R$ " + (rMensal.toFixed(2)));
console.log ("Despesas totais: R$ " + (soma.toFixed(2)));
console.log ("Sobra do mês: R$ " + (sobra.toFixed(2)));
console.log (mensagem);

alert("Nome: " + (nome) + "\nRenda mensal: R$ " + (rMensal.toFixed(2)) + "\nDespesas totais: R$ " + (soma.toFixed(2)) + "\nSobra do mês: R$ " + (sobra.toFixed(2)) + "\n" + mensagem);





