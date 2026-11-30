class  Jogador {
    private _id: number;
    private _nome: string;
    private _vida: number;
    private _forcaAtaque: number;
    private _energia: number;
        constructor (id: number, nome: string, vida: number, forcaAtaque: number, energia: number){
            this._id = id;
            this._nome = nome;
            this._vida = 100;
            this._forcaAtaque = forcaAtaque;
            this._energia = 100;
}
       public get id(): number {
            return this._id
        }
       public get nome(): string {
            return this._nome
       }   
       public set nome(novoNome: string) {
            this._nome = novoNome;
    }   
    
       public get vida(): number {
            return this._vida
        }
       
       public get forcaAtaque(): number {
            return this._forcaAtaque
        }
    
       public get energia(): number{
            return this._energia
       }

        atacar(adversario: Jogador): void {
            adversario.receberDano(this.forcaAtaque)
        }
        receberDano(valor: number): void {
            this._vida = this._vida - valor
            if (this._vida < 0 ) {
                this._vida = 0
        }
    }
        public estaVivo(): boolean {
            return this._vida > 0
        }
        recuperarVida(valor: number): void {
            if (valor <= 0)
                return 
            this._vida += valor
                if (this._vida > 100){
                    this._vida = 100 
                }
            
    }

}

class  Guerreiro  extends Jogador {
      private _bonusAtaque: number; 

        constructor(id: number, nome: string, vida: number, forcaAtaque: number, energia: number, bonusAtaque: number) {
            super(id, nome, vida, forcaAtaque, energia)
                this._bonusAtaque = bonusAtaque 

        }
        public get bonusAtaque(): number{
            return this._bonusAtaque
        } 
        public set bonusAtaque(novobonus: number) {
    if (novobonus < 0) {
        return;
    }

    this._bonusAtaque = novobonus;
}

    public atacar(adversario: Jogador): void {
    super.atacar(adversario);
    adversario.receberDano(this._bonusAtaque);
}

}

class Mago extends Jogador {
    private _mana: number;

    constructor(
        id: number,
        nome: string,
        vida: number,
        forcaAtaque: number,
        energia: number,
        mana: number
    ) {
        super(id, nome, vida, forcaAtaque, energia);

        if (mana < 0) {
            this._mana = 0;
        } else if (mana > 100) {
            this._mana = 100;
        } else {
            this._mana = mana;
        }
    }

    public get mana(): number {
        return this._mana;
    }

    public atacar(adversario: Jogador): void {
        super.atacar(adversario);

        if (this._mana >= 10) {
            adversario.receberDano(this.forcaAtaque);
            this._mana -= 10;
        }
    }

    public recuperarMana(valor: number): void {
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
    private _jogadores: Jogador[] = [];

    public incluir(jogador: Jogador): boolean {
        if (this.consultar(jogador.id) !== null) {
            return false;
        }

        this._jogadores.push(jogador);
        return true;
    }

    public consultar(id: number): Jogador | null {
        const jogador = this._jogadores.find(
            (item) => item.id === id
        );

        return jogador ?? null;
    }

    public excluir(id: number): boolean {
        const indice = this._jogadores.findIndex(
            (item) => item.id === id
        );

        if (indice === -1) {
            return false;
        }

        this._jogadores.splice(indice, 1);
        return true;
    }

    public batalhar(idAtacante: number, idAdversario: number): void {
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

    public contarJogadoresVivos(): number {
        return this._jogadores.filter(
            (jogador) => jogador.estaVivo()
        ).length;
    }

    public listarJogadoresVivos(): Jogador[] {
        return this._jogadores.filter(
            (jogador) => jogador.estaVivo()
        );
    }

    public recuperarMana(id: number, valor: number): void {
        const jogador = this.consultar(id);

        if (jogador instanceof Mago) {
            jogador.recuperarMana(valor);
        }
    }

    public consultarMaisForte(): Jogador | null {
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

console.log(
    "Jogadores:",
    jogo.listarJogadoresVivos().map((jogador) => jogador.nome)
);

console.log("\n=== RECUPERAÇÃO DE MANA ===");

jogo.recuperarMana(3, 30);
console.log("Mana de Merlin:", merlin.mana);

console.log("\n=== JOGADOR MAIS FORTE ===");

const maisForte = jogo.consultarMaisForte();

console.log("Mais forte:", maisForte?.nome ?? "Nenhum");

console.log("\n=== OUTROS TESTES ===");

const outroJogador = new Jogador(2, "Outro", 100, 10, 100);

console.log(
    "Inclusão com ID repetido:",
    jogo.incluir(outroJogador)
);

jogo.recuperarMana(2, 50);

console.log("Mana de Merlin:", merlin.mana);


    
    
    
    
    


        
        
        
    


       

     
        
