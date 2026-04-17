
class VooSeguro {
    #codigo;
    #combustivel;

    constructor(codigoPassado) {
        this.#codigo = codigoPassado;
        this.#combustivel = 100;
    }


    get lerCombustivel() {
        return `O tanque do voo ${this.#codigo} está em ${this.#combustivel}%`;
    }


    set abastecer(quantidade) {
        if (quantidade < 0) {
            alert("Erro: Não é possível tirar combustível!");
        } else if (this.#combustivel + quantidade > 100) {
            alert("Erro: O tanque não pode passar de 100%!");
        } else {
            this.#combustivel = this.#combustivel + quantidade;
            console.log("Abastecimento realizado!");
        }
    }

    // Método simples para diminuir o combustível
    gastarCombustivel(quantidade) {
        if (this.#combustivel - quantidade < 0) {
            alert("Combustível insuficiente para decolar!");
        } else {
            this.#combustivel = this.#combustivel - quantidade;
        }
    }
}

const meuVoo = new VooSeguro("VIP-001");


const painelTexto = document.getElementById("painelCombustivel");
const botaoGastar = document.getElementById("btnGastar");
const botaoAbastecer = document.getElementById("btnAbastecerSeguro");

botaoGastar.onclick = function() {
    meuVoo.gastarCombustivel(10); 
    painelTexto.innerText = meuVoo.lerCombustivel; 
};


botaoAbastecer.onclick = function() {
    meuVoo.abastecer = 10; 
    painelTexto.innerText = meuVoo.lerCombustivel; 
};