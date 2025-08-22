let numMin = 1;
let numMax = 20;

let sommaDispari = 0;
let contaDispari = 0;

for (let i = numMin; i <= numMax; i++) {
    if (i % 2 == 0) {

        console.log(`Numero Pari : ${i}`);
    } else {
        sommaDispari = sommaDispari + i;
        contaDispari = contaDispari + 1;

    }
}

let mediaDispari = sommaDispari / contaDispari;
console.log(`Media dei numeri dispari: ${mediaDispari}`);