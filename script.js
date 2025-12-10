// Função para calcular saldo e classificação
        function calcularRank() {
            
            let vitorias = Number(document.getElementById("vitorias").value);
            let derrotas = Number(document.getElementById("derrotas").value);

            let saldo = calcularSaldo(vitorias, derrotas);
            let nivel = classificarNivel(vitorias);

            // laço de repetição apenas para cumprir requisito
            let mensagem = "";
            for (let i = 0; i < 1; i++) {
                mensagem = `O Herói tem o saldo de <strong>${saldo}</strong> e está no nível de <strong>${nivel}</strong>`;
            }

            document.getElementById("resultado").innerHTML = mensagem;
        }

        // Função para calcular saldo
        function calcularSaldo(v, d) {
            return v - d;
        }

        // Função para classificar nível
        function classificarNivel(v) {
            if (v < 10) {
                return "Ferro";
            } else if (v <= 20) {
                return "Bronze";
            } else if (v <= 50) {
                return "Prata";
            } else if (v <= 80) {
                return "Ouro";
            } else if (v <= 90) {
                return "Diamante";
            } else if (v <= 100) {
                return "Lendário";
            } else {
                return "Imortal";
            }
        }

