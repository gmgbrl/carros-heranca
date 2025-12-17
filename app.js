class Carro {
    constructor (marca, cor){
        this.marca = marca;
        this.cor = cor;
        this.velocidade = 0;
    }

    ligar(){
        return `O carro ${this.marca} de cor ${this.cor} ligou o motor.`
    }
    acelerar(quantidade){
        this.velocidade+= quantidade;
        return `${this.marca} está acelerando. Velocidade atual: ${this.velocidade} km/h`
    }
    reduzir(quantidade){
        this.velocidade-= quantidade;
        return `${this.marca} está reduzindo. Velocidade atual: ${this.velocidade} km/h`
    }
    frear(){
        this.velocidade = 0
        return `${this.marca} parou.` 
    }    

}

class Caminhonete extends Carro {
    constructor(marca, cor, capacidadedeCarga){
        super(marca, cor);
        this.capacidadedeCarga = capacidadedeCarga;
    }
    carregar(peso){
        if(peso <= this.capacidadedeCarga) {
            return `Carregamento de ${peso}kg. Capacidade OK. (Até ${this.capacidadedeCarga}kg.) `
        } else {
            return `Aviso: O peso de ${peso}kg excede a capacidade de ${this.capacidadedeCarga}.`
        }
    }
}


const tritonCaminhonete = new Caminhonete ("Mitsubishi", "prata", 800);
const s10Caminhonete = new Caminhonete ("S10", "azul", 1000);
console.log(tritonCaminhonete.carregar(500))
console.log(s10Caminhonete.carregar(1500))

//const meuCarro = new Carro ("Fiat", "Amarela");
//const meuFusca = new Carro ("Volkswagem", "Preto");

//console.log(meuFusca.ligar());
//console.log(meuFusca.acelerar(50));
//console.log(meuFusca.acelerar(30));
//console.log(meuFusca.reduzir(70));
