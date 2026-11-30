"use strict";
class Jogador {
    constructor(id, nome, vida, forcaAtaque, energia) {
        this._id = id;
        this._nome = nome;
        this._vida = 100;
        this._forcaAtaque = forcaAtaque;
        this._energia = 100;
    }
    get id() {
        return this._id;
    }
    get nome() {
        return this._nome;
    }
    set nome(novoNome) {
        this._nome = novoNome;
    }
    get vida() {
        return this._vida;
    }
    get forcaAtaque() {
        return this._forcaAtaque;
    }
    get energia() {
        return this._energia;
    }
    atacar(adversario) {
        adversario.receberDano(this.forcaAtaque);
    }
    receberDano(valor) {
        this._vida = this._vida - valor;
        if (this._vida < 0) {
            this._vida = 0;
        }
    }
    estaVivo() {
        return this._vida > 0;
    }
    recuperarVida(valor) {
        if (valor <= 0)
            return;
        this._vida += valor;
        if (this._vida > 100) {
            this._vida = 100;
        }
    }
}
class Guerreiro extends Jogador {
    constructor(id, nome, vida, forcaAtaque, energia, bonusAtaque) {
        super(id, nome, vida, forcaAtaque, energia);
        this._bonusAtaque = bonusAtaque;
    }
    get bonusAtaque() {
        return this._bonusAtaque;
    }
    set bonusAtaque(novobonus) {
        if (novobonus < 0) {
            return;
        }
        this._bonusAtaque = novobonus;
    }
    atacar(adversario) {
        super.atacar(adversario);
        adversario.receberDano(this._bonusAtaque);
    }
}
class Mago extends Jogador {
    constructor(id, nome, vida, forcaAtaque, energia, mana) {
        super(id, nome, vida, forcaAtaque, energia);
        if (mana < 0) {
            this._mana = 0;
        }
        else if (mana > 100) {
            this._mana = 100;
        }
        else {
            this._mana = mana;
        }
    }
    get mana() {
        return this._mana;
    }
    atacar(adversario) {
        super.atacar(adversario);
        if (this._mana >= 10) {
            adversario.receberDano(this.forcaAtaque);
            this._mana -= 10;
        }
    }
    recuperarMana(valor) {
        if (valor <= 0) {
            return;
        }
        this._mana += valor;
        if (this._mana > 100) {
            this._mana = 100;
        }
    }
}
class Jogo {
    constructor() {
        this._jogadores = [];
    }
    incluir(jogador) {
        if (this.consultar(jogador.id) !== null) {
            return false;
        }
        this._jogadores.push(jogador);
        return true;
    }
    consultar(id) {
        const jogador = this._jogadores.find((item) => item.id === id);
        return jogador ?? null;
    }
    excluir(id) {
        const indice = this._jogadores.findIndex((item) => item.id === id);
        if (indice === -1) {
            return false;
        }
        this._jogadores.splice(indice, 1);
        return true;
    }
    batalhar(idAtacante, idAdversario) {
        const atacante = this.consultar(idAtacante);
        const adversario = this.consultar(idAdversario);
        if (atacante === null || adversario === null) {
            return;
        }
        if (atacante === adversario) {
            return;
        }
        if (!atacante.estaVivo() || !adversario.estaVivo()) {
            return;
        }
        atacante.atacar(adversario);
    }
    contarJogadoresVivos() {
        return this._jogadores.filter((jogador) => jogador.estaVivo()).length;
    }
    listarJogadoresVivos() {
        return this._jogadores.filter((jogador) => jogador.estaVivo());
    }
    recuperarMana(id, valor) {
        const jogador = this.consultar(id);
        if (jogador instanceof Mago) {
            jogador.recuperarMana(valor);
        }
    }
    consultarMaisForte() {
        const vivos = this.listarJogadoresVivos();
        if (vivos.length === 0) {
            return null;
        }
        let maisForte = vivos[0];
        for (const jogador of vivos) {
            if (jogador.forcaAtaque > maisForte.forcaAtaque) {
                maisForte = jogador;
            }
        }
        return maisForte;
    }
}
const jogo = new Jogo();
// Criando os jogadores
const arthur = new Jogador(1, "Arthur", 100, 15, 100);
const thor = new Guerreiro(2, "Thor", 100, 20, 100, 10);
const merlin = new Mago(3, "Merlin", 100, 15, 100, 20);
console.log("=== CADASTRO DOS JOGADORES ===");
console.log("Arthur:", jogo.incluir(arthur));
console.log("Thor:", jogo.incluir(thor));
console.log("Merlin:", jogo.incluir(merlin));
console.log("\n=== BATALHAS ===");
jogo.batalhar(1, 2);
console.log("Vida de Thor:", thor.vida);
jogo.batalhar(2, 3);
console.log("Vida de Merlin:", merlin.vida);
jogo.batalhar(3, 1);
console.log("Vida de Arthur:", arthur.vida);
jogo.batalhar(3, 1);
console.log("Vida de Arthur:", arthur.vida);
jogo.batalhar(3, 1);
console.log("Vida de Arthur:", arthur.vida);
jogo.batalhar(2, 1);
console.log("Vida de Arthur:", arthur.vida);
jogo.batalhar(1, 2);
console.log("Arthur tenta atacar Thor: ataque não realizado.");
console.log("\n=== JOGADORES VIVOS ===");
console.log("Quantidade:", jogo.contarJogadoresVivos());
console.log("Jogadores:", jogo.listarJogadoresVivos().map((jogador) => jogador.nome));
console.log("\n=== RECUPERAÇÃO DE MANA ===");
jogo.recuperarMana(3, 30);
console.log("Mana de Merlin:", merlin.mana);
console.log("\n=== JOGADOR MAIS FORTE ===");
const maisForte = jogo.consultarMaisForte();
console.log("Mais forte:", maisForte?.nome ?? "Nenhum");
console.log("\n=== OUTROS TESTES ===");
const outroJogador = new Jogador(2, "Outro", 100, 10, 100);
console.log("Inclusão com ID repetido:", jogo.incluir(outroJogador));
jogo.recuperarMana(2, 50);
console.log("Mana de Merlin:", merlin.mana);
