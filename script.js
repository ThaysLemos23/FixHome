(function () {
    "use strict";

    const ICONES = {
        chave: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
        gotas: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
        fogo: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
        raio: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
        alerta: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
        sol: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
        relogio: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        nivel: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="12" y1="21" x2="12" y2="10"/><line x1="20" y1="21" x2="20" y2="4"/>'
    };

    function svg(nome, tam) {
        return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONES[nome] + '</svg>';
    }

    const ROTULO_CATEGORIA = { cozinha: "Cozinha", banheiro: "Banheiro", geral: "Elétrica & Geral" };
    const PILULA_CATEGORIA = { cozinha: "pilula pilula-terracota", banheiro: "pilula pilula-menta", geral: "pilula pilula-amarela" };
    const FUNDO_ICONE = { cozinha: "#FDECE4", banheiro: "#C7E2DB", geral: "#F3DE79" };

    const TUTORIAIS = [
        {
            id: 1,
            categoria: "banheiro",
            icone: "gotas",
            titulo: "Pia pingando embaixo do registro",
            descricao: "Vazamento embaixo da pia do banheiro costuma ser a vedação ou o sifão. Com ferramentas básicas você resolve em poucos minutos.",
            tempo: "15 min",
            nivel: "Fácil",
            alerta: "Feche o registro de água antes de começar e proteja o piso com um pano.",
            ferramentas: ["Chave ajustável ou chave de boca", "Fita veda-rosca (Teflon)", "Balde", "Pano seco"],
            passos: [
                "Feche o registro de água da pia e abra a torneira para esvazar a tubulação.",
                "Coloque o balde embaixo e afrouxe as porcas do sifão com a chave ajustável.",
                "Inspecione a borracha de vedação: se estiver ressecada ou deformada, substitua-a.",
                "Reaperte as porcas com cuidado — sem excesso de força — e aplique fita Teflon nas rosca.",
                "Abra o registro, deixe correr por alguns minutos e confira se o vazamento parou."
            ],
            palavras: "pia vazamento agua sifao registro banheiro torneira",
            videoId: "RCm0JBBDJAI"
        },
        {
            id: 2,
            categoria: "banheiro",
            icone: "gotas",
            titulo: "Descarga vazando sem parar",
            descricao: "Se a descarga vaza continuamente, a vedação interna do tanque ou a boia fora de nível são os suspeitos habituais.",
            tempo: "20 min",
            nivel: "Fácil",
            alerta: "Feche o registro de água do tanque antes de abrir a tampa interna.",
            ferramentas: ["Chave de fenda", "Balde", "Pano"],
            passos: [
                "Feche o registro de água do tanque de descarga.",
                "Abra a tampa do tanque e verifique se a boia está regulada na altura correta.",
                "Inspecione a borracha de vedação do fundo: se estiver gasta, substitua-a.",
                "Recoloque a tampa, abra o registro e teste o acionamento da descarga.",
                "Confira por alguns minutos se a água para de escorrer sozinha."
            ],
            palavras: "descarga vaso tanque vazamento banheiro boia",
            videoId: "DKMwSU3gpHA"
        },
        {
            id: 3,
            categoria: "banheiro",
            icone: "raio",
            titulo: "Instalação de Chuveiro",
            descricao: "Instalar um chuveiro novo no banheiro não precisa ser um bicho de 7 cabeças. Veja como testar com segurança.",
            tempo: "25 min",
            nivel: "Médio",
            alerta: "RISCO ELÉTRICO: desligue o disjuntor do chuveiro antes de qualquer inspeção e nunca toque nos contatos com as mãos molhadas.",
            ferramentas: ["Chave de fenda", "Multímetro (opcional)", "Pano seco"],
            passos: [
                "O circuito do chuveiro deve ser desligado no disjuntor. A ausência de tensão precisa ser confirmada com instrumento adequado.",
                "O profissional verifica a tubulação, a pressão da água e a compatibilidade da entrada do chuveiro.",
                "A instalação mecânica deve seguir o manual do fabricante, respeitando o tipo de conexão e as instruções de vedação.",
                "Um eletricista deve dimensionar os cabos, o disjuntor, o aterramento e os conectores conforme a potência e a tensão do aparelho e as normas aplicáveis.",
                "Antes de energizar o aparelho, é necessário deixar a água circular para preencher a câmara interna. O profissional verifica vazamentos e realiza os testes elétricos de segurança."
            ],
            palavras: "chuveiro instalação como instalar colocar banheiro",
            videoId: "NNbXrl4ZMzA"
        },
        {
            id: 4,
            categoria: "cozinha",
            icone: "gotas",
            titulo: "Desentupir Pia",
            descricao: "Restos de alimentos, gordura e resíduos podem se acumular no encanamento e impedir a passagem da água. A limpeza ajuda a restabelecer o escoamento.",
            tempo: "20 min",
            nivel: "Fácil",
            alerta: "Não misture produtos químicos, especialmente água sanitária com desentupidores ou outros produtos de limpeza. Utilize luvas durante o procedimento.",
            ferramentas: [
                "Luvas de proteção",
                "Desentupidor de borracha",
                "Recipiente ou balde",
                "Pano velho",
                "Água morna"
            ],
            passos: [
                "Retire os restos de alimentos e a água acumulada na superfície da pia.",
                "Coloque um balde embaixo do sifão para recolher a água e os resíduos.",
                "Utilize o desentupidor de borracha sobre o ralo, garantindo que esteja bem vedado.",
                "Faça movimentos firmes de pressão e sucção por alguns segundos.",
                "Retire o desentupidor e verifique se a água voltou a escoar normalmente.",
                "Se o entupimento continuar, pode ser necessário limpar o sifão, seguindo as orientações do fabricante ou solicitando ajuda especializada."
            ],
            palavras: "pia entupida desentupir cozinha ralo encanamento água gordura sifão",
            videoId: "0B5PdX3LwOs"
        },
        {
            id: 5,
            categoria: "cozinha",
            icone: "alerta",
            titulo: "Instalar fogão ",
            descricao: "Situação de atenção imediata. Siga a sequência de segurança abaixo e não tente improvisar reparos na tubulação.",
            tempo: "10 min",
            nivel: "Urgente",
            alerta: "NÃO acenda fósforos, isqueiros nem ligue interruptores ou aparelhos elétricos. Isso pode provocar uma explosão.",
            ferramentas: ["Nenhuma ferramenta necessária"],
            passos: [
                "Feche imediatamente o registro geral de gás do imóvel.",
                "Abra janelas e portas para ventilar bem o ambiente.",
                "Não acenda nada elétrico nem use aparelhos que gerem faísca.",
                "Se o cheiro persistir, saia do local e chame a concessionária de gás ou os bombeiros.",
                "Só retorne ao ambiente quando o odor desaparecer por completo."
            ],
            palavras: "gás cheiro vazamento fogao cozinha segurança emergencia",
            videoId: "xiBk0xe_1nI"
        },
        {
            id: 6,
            categoria: "cozinha",
            icone: "gotas",
            titulo: "Torneira do tanque pingando",
            descricao: "Gotas constantes na torneira indicam desgaste na vedação interna. A troca do cartucho resolve o problema.",
            tempo: "15 min",
            nivel: "Fácil",
            alerta: "Feche o registro de água antes de desmontar a torneira.",
            ferramentas: ["Chave de fenda", "Ajustável pequena", "Pano"],
            passos: [
                "Feche o registro de água da torneira e abra para esvazar.",
                "Retire a tampinha da alavanca e afrouxe o parafuso interno.",
                "Retire a alavanca e desenrosque o cartucho com a chave ajustável.",
                "Instale o cartucho novo no mesmo alinhamento do antigo.",
                "Recoloque tudo, abra o registro e teste o fechamento da água."
            ],
            palavras: "torneira pia pingando cozinha vazamento cartucho",
            videoId: "cTGdQefZoEw"
        },
        {
            id: 7,
            categoria: "geral",
            icone: "raio",
            titulo: "Disjuntor desarmando sozinho",
            descricao: "Quadro elétrico desarmando sem motivo aparente pode ser sobrecarga ou defeito em um circuito. Aprenda a identificar com segurança.",
            tempo: "30 min",
            nivel: "Médio",
            alerta: "Trabalhe com as mãos secas e, se possível, desligue o disjuntor geral antes de inspecionar os circuitos.",
            ferramentas: ["Chave de fenda isolada", "Lâmpada de teste"],
            passos: [
                "Identifique qual disjuntor está desarmado e desligue também o disjuntor geral.",
                "Desligue todos os aparelhos ligados no circuito afetado.",
                "Ligue o disjuntor geral e depois o disjuntor do circuito com os aparelhos ainda desligados.",
                "Religue os aparelhos um a um para descobrir qual deles causa a desarmamento.",
                "Se o disjuntor desarmar mesmo sem aparelhos, chame um eletricista — o defeito é no circuito."
            ],
            palavras: "disjuntor quadro luz elétrica curto energia",
            videoId: "hIbqE44ytkk"
        },
        {
            id: 8,
            categoria: "geral",
            icone: "sol",
            titulo: "Trocar Lâmpada",
            descricao: "Lâmpadas queimadas ou com defeito podem deixar o ambiente sem iluminação. A substituição correta restabelece a iluminação e garante um uso adequado.",
            tempo: "5 min",
            nivel: "Fácil",
            alerta: "Desligue o interruptor e o disjuntor do circuito antes de começar. Aguarde a lâmpada esfriar completamente. Nunca toque em fios ou partes elétricas expostas.",
            ferramentas: [
                "Lâmpada nova compatível com o soquete",
                "Escada firme, se necessário",
                "Luvas de proteção"
            ],
            passos: [
                "Desligue o interruptor e o disjuntor responsável pelo circuito da lâmpada.",
                "Aguarde alguns minutos até que a lâmpada antiga esfrie completamente.",
                "Utilize uma escada firme para alcançar a luminária, se necessário.",
                "Retire cuidadosamente a lâmpada antiga, girando-a no sentido anti-horário.",
                "Confira se a lâmpada nova possui o mesmo tipo de soquete e tensão compatível com a instalação.",
                "Encaixe a lâmpada nova girando suavemente no sentido horário, sem apertar excessivamente.",
                "Afaste-se da luminária e religue o disjuntor e o interruptor para verificar o funcionamento."
            ],
            palavras: "trocar lampada luz iluminação eletrica soquete lâmpada queimada",
            videoId: "kkDqTnl3IOQ"
        }
    ];

    function normalizar(texto) {
        return (texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }

    function carregarConcluidos() {
        try {
            return new Set(JSON.parse(localStorage.getItem("fixhome_concluidos") || "[]"));
        } catch (e) {
            return new Set();
        }
    }

    function salvarConcluidos(conjunto) {
        try {
            localStorage.setItem("fixhome_concluidos", JSON.stringify(Array.from(conjunto)));
        } catch (e) {}
    }

    const concluidos = carregarConcluidos();
    const grade = document.getElementById("grade-tutoriais");
    const campoBusca = document.getElementById("campo-busca");
    const btnBuscar = document.getElementById("btn-buscar");

    const favoritos = new Set();
    const notas = {};
    let usuarioAtual = null;
    let modalAtual = null;

    const linkConta = document.getElementById("link-conta");

    function primeiroNome() {
        const meta = (usuarioAtual && usuarioAtual.user_metadata) || {};
        const nome = meta.nome || (usuarioAtual ? String(usuarioAtual.email).split("@")[0] : "");
        return nome.split(" ")[0] || "Conta";
    }

    function atualizarMenuConta() {
        if (!linkConta) return;
        linkConta.textContent = usuarioAtual ? "Olá, " + primeiroNome() : "Entrar";
    }

    function atualizarPainelConta() {
        const caixaLogin = document.getElementById("caixa-login");
        const caixaLogado = document.getElementById("caixa-logado");
        if (!caixaLogin || !caixaLogado) return;

        const titulos = document.querySelector(".cabecalho-secao h2");
        const subtitulos = document.querySelector(".cabecalho-secao p");
        if (usuarioAtual) {
            if (titulos) titulos.textContent = "Seu perfil FixHome";
            if (subtitulos) subtitulos.textContent = "Aqui ficam seus favoritos, avaliações e reparos concluídos em um só lugar.";
        } else {
            if (titulos) titulos.textContent = "Entre na sua conta";
            if (subtitulos) subtitulos.textContent = "Com uma conta grátis você avalia os tutoriais, marca favoritos e acompanha seu histórico de consertos.";
        }

        if (usuarioAtual) {
            caixaLogin.hidden = true;
            caixaLogado.hidden = false;
            preencherPainelConta();
        } else {
            caixaLogin.hidden = false;
            caixaLogado.hidden = true;
        }
    }

    async function preencherPainelConta() {
        if (!usuarioAtual) return;
        const nomeEl = document.getElementById("logado-nome");
        const emailEl = document.getElementById("logado-email");
        if (!nomeEl || !emailEl) return;

        const meta = usuarioAtual.user_metadata || {};
        const nomeCompleto = meta.nome || primeiroNome();
        nomeEl.textContent = nomeCompleto;
        emailEl.textContent = usuarioAtual.email;

        const iniciais = nomeCompleto
            .trim().split(/\s+/)
            .slice(0, 2)
            .map(function (p) { return p.charAt(0).toUpperCase(); })
            .join("");
        const avatar = document.getElementById("avatar-iniciais");
        if (avatar) avatar.textContent = iniciais || "?";
        const saudacao = document.getElementById("perfil-saudacao");
        if (saudacao) saudacao.textContent = "Olá, " + primeiroNome() + "!";

        const selo = document.getElementById("selo-perfil");
        const infoPerfil = document.getElementById("info-perfil");

        try {
            const resultados = await Promise.all([
                sb.from("favoritos").select("tutorial_id, tutoriais(titulo)", { count: "exact" }).eq("usuario_id", usuarioAtual.id),
                sb.from("avaliacoes").select("id", { count: "exact", head: true }).eq("usuario_id", usuarioAtual.id),
                sb.from("perfis").select("perfil").eq("id", usuarioAtual.id).maybeSingle()
            ]);

            const favResultado = resultados[0];
            const favCount = favResultado.count || 0;
            document.getElementById("info-favoritos").textContent = favCount;
            document.getElementById("info-avaliacoes").textContent = resultados[1].count || 0;

            const perfil = resultados[2].data && resultados[2].data.perfil;
            const eAdmin = perfil === "admin";
            if (selo) {
                selo.textContent = eAdmin ? "Administrador" : "Usuário";
                selo.classList.toggle("admin", eAdmin);
            }
            if (infoPerfil) infoPerfil.textContent = eAdmin ? "Administrador" : "Usuário";

            const listaFav = document.getElementById("lista-favoritos");
            if (listaFav) {
                if (favCount === 0) {
                    listaFav.innerHTML = '<li class="item-vazio">Nenhum favorito ainda. Clique na estrela de um tutorial para salvar.</li>';
                } else {
                    listaFav.innerHTML = favResultado.data
                        .filter(function (f) { return f.tutoriais; })
                        .map(function (f) {
                            return '<li><a href="tutoriais.html?busca=' + encodeURIComponent(f.tutoriais.titulo) + '">' +
                                '<span>' + f.tutoriais.titulo + "</span>" +
                                '<span class="seta-lista">Abrir →</span></a></li>';
                        }).join("");
                }
            }
        } catch (e) {}

        const listaConc = document.getElementById("lista-concluidos");
        const infoConc = document.getElementById("info-concluidos");
        if (listaConc && infoConc) {
            const concluidosSalvos = carregarConcluidos();
            infoConc.textContent = concluidosSalvos.size;
            if (concluidosSalvos.size === 0) {
                listaConc.innerHTML = '<li class="item-vazio">Você ainda não concluiu nenhum reparo.</li>';
            } else {
                listaConc.innerHTML = TUTORIAIS
                    .filter(function (t) { return concluidosSalvos.has(t.id); })
                    .map(function (t) {
                        return '<li><a href="tutoriais.html?busca=' + encodeURIComponent(t.titulo) + '">' +
                            '<span>' + t.titulo + "</span>" +
                            '<span class="seta-lista">Rever →</span></a></li>';
                    }).join("");
                if (!listaConc.innerHTML) {
                    listaConc.innerHTML = '<li class="item-vazio">Você ainda não concluiu nenhum reparo.</li>';
                }
            }
        }
    }

    function aoMudarSessao() {
        atualizarMenuConta();
        atualizarPainelConta();
        if (grade) recarregarPreferencias();
    }

    if (typeof sb !== "undefined") {
        sb.auth.getSession().then(function (r) {
            definirUsuario(r.data ? r.data.session : null);
            if (grade) recarregarPreferencias();
        });

        sb.auth.onAuthStateChange(function (evento, sessao) {
            definirUsuario(sessao);
            aoMudarSessao();
        });
    }

    function definirUsuario(sessao) {
        usuarioAtual = sessao ? sessao.user : null;
    }

    function recarregarPreferencias() {
        if (!grade) return;
        carregarFavoritosENotas().then(function () {
            renderizar();
            if (modalAtual) atualizarAvaliacaoModal();
            const btnSohFav = document.getElementById("btn-soh-favoritos");
            if (btnSohFav) btnSohFav.hidden = !usuarioAtual;
        });
    }

    const formEntrar = document.getElementById("form-entrar");
    const formCadastrar = document.getElementById("form-cadastrar");

    function mostrarMsg(el, texto, tipo) {
        if (!el) return;
        el.textContent = texto;
        el.className = "msg-form " + (tipo || "erro");
        el.hidden = false;
    }

    function traduzirErro(erro) {
        const m = String((erro && erro.message) || erro || "");
        if (/Invalid login credentials/i.test(m)) return "E-mail ou senha incorretos.";
        if (/User already registered/i.test(m)) return "Este e-mail já está cadastrado. Use a tela de Entrar.";
        if (/Password should be at least/i.test(m)) return "A senha precisa de pelo menos 6 caracteres.";
        if (/Email not confirmed/i.test(m)) return "Confirme seu e-mail antes de entrar.";
        if (/Unable to validate email/i.test(m)) return "Informe um e-mail válido.";
        return m || "Algo deu errado. Tente novamente.";
    }

    if (formEntrar) {
        formEntrar.addEventListener("submit", async function (e) {
            e.preventDefault();
            const msg = document.getElementById("msg-entrar");
            msg.hidden = true;
            const botao = formEntrar.querySelector("button[type=submit]");
            botao.disabled = true;
            const r = await sb.auth.signInWithPassword({
                email: document.getElementById("entrar-email").value.trim(),
                password: document.getElementById("entrar-senha").value
            });
            botao.disabled = false;
            if (r.error) {
                mostrarMsg(msg, traduzirErro(r.error));
            } else {
                mostrarMsg(msg, "Login realizado! Voltando para a tela de início...", "ok");
                setTimeout(function () { window.location.href = "index.html"; }, 900);
            }
        });
    }

    if (formCadastrar) {
        formCadastrar.addEventListener("submit", async function (e) {
            e.preventDefault();
            const msg = document.getElementById("msg-cadastrar");
            msg.hidden = true;
            const botao = formCadastrar.querySelector("button[type=submit]");
            botao.disabled = true;
            const r = await sb.auth.signUp({
                email: document.getElementById("cad-email").value.trim(),
                password: document.getElementById("cad-senha").value,
                options: { data: { nome: document.getElementById("cad-nome").value.trim() } }
            });
            botao.disabled = false;
            if (r.error) {
                mostrarMsg(msg, traduzirErro(r.error));
            } else if (!r.data.session) {
                mostrarMsg(msg, "Conta criada! Confirme seu e-mail e volte para a tela de início.", "ok");
                setTimeout(function () { window.location.href = "index.html"; }, 1800);
            } else {
                mostrarMsg(msg, "Conta criada! Voltando para a tela de início...", "ok");
                setTimeout(function () { window.location.href = "index.html"; }, 900);
            }
        });
    }

    const btnSair = document.getElementById("btn-sair");
    if (btnSair) {
        btnSair.addEventListener("click", async function () {
            await sb.auth.signOut();
            mostrarMsg(document.getElementById("msg-sair"), "Você saiu da sua conta.", "ok");
        });
    }

    document.querySelectorAll(".menu-perfil-item[data-secao]").forEach(function (item) {
        item.addEventListener("click", function () {
            document.querySelectorAll(".menu-perfil-item[data-secao]").forEach(function (i) {
                i.classList.remove("ativo");
            });
            document.querySelectorAll(".secao-perfil").forEach(function (s) {
                s.classList.remove("ativo");
            });
            item.classList.add("ativo");
            const alvo = document.getElementById("secao-" + item.dataset.secao);
            if (alvo) alvo.classList.add("ativo");
        });
    });

    if (!grade) {
        function irParaTutoriais(termo) {
            window.location.href = termo
                ? "tutoriais.html?busca=" + encodeURIComponent(termo)
                : "tutoriais.html";
        }

        if (btnBuscar && campoBusca) {
            btnBuscar.addEventListener("click", function () {
                irParaTutoriais(campoBusca.value.trim());
            });
            campoBusca.addEventListener("keydown", function (e) {
                if (e.key === "Enter") {
                    e.preventDefault();
                    irParaTutoriais(campoBusca.value.trim());
                }
            });
        }

        document.querySelectorAll(".tag-atalho").forEach(function (tag) {
            tag.addEventListener("click", function () {
                irParaTutoriais(tag.dataset.termo);
            });
        });

        return;
    }

    const semResultados = document.getElementById("sem-resultados");
    const btnLimpar = document.getElementById("btn-limpar-busca");
    const modal = document.getElementById("modal-tutorial");
    const btnFecharModal = document.getElementById("btn-fechar-modal");

    const estado = { categoria: "todos", termo: "", sohFavoritos: false };

    function aplicarCategoria(cat) {
        estado.categoria = cat;
        document.querySelectorAll(".btn-filtro[data-categoria]").forEach(function (b) {
            b.classList.toggle("ativo", b.dataset.categoria === cat);
        });
        if (cat !== "todos") {
            estado.sohFavoritos = false;
            const btnSohFav = document.getElementById("btn-soh-favoritos");
            if (btnSohFav) btnSohFav.classList.remove("ativo");
        }
    }

    function filtrar() {
        const termo = normalizar(estado.termo);
        return TUTORIAIS.filter(function (t) {
            const passaCategoria = estado.categoria === "todos" || t.categoria === estado.categoria;
            if (!passaCategoria) return false;
            if (estado.sohFavoritos && !favoritos.has(t.id)) return false;
            if (!termo) return true;
            const alvo = normalizar(t.titulo + " " + t.descricao + " " + t.palavras + " " + ROTULO_CATEGORIA[t.categoria]);
            return alvo.indexOf(termo) !== -1;
        });
    }

    function montarCard(t) {
        const concluido = concluidos.has(t.id);
        const favoritado = favoritos.has(t.id);
        const infoNota = notas[t.id];
        return (
            '<article class="card-tutorial">' +
                '<div class="card-topo">' +
                    '<div class="card-topo-esquerda">' +
                        '<div class="card-icone" style="background-color:' + FUNDO_ICONE[t.categoria] + '">' + svg(t.icone, 22) + "</div>" +
                        '<button type="button" class="btn-favorito' + (favoritado ? " ativo" : "") + '" data-fav="' + t.id + '" aria-label="Favoritar tutorial" title="Favoritar">' + (favoritado ? "★" : "☆") + "</button>" +
                    "</div>" +
                    '<span class="card-tag-comodo">' + ROTULO_CATEGORIA[t.categoria] + "</span>" +
                "</div>" +
                "<h3>" + t.titulo + "</h3>" +
                "<p>" + t.descricao + "</p>" +
                '<div class="card-infos">' +
                    "<span>" + svg("relogio", 15) + t.tempo + "</span>" +
                    "<span>" + svg("nivel", 15) + "Nível: " + t.nivel + "</span>" +
                    (infoNota ? '<span class="nota-card"><span class="estrela-mini">★</span>' + infoNota.media.toFixed(1) + " (" + infoNota.total + ")</span>" : "") +
                    (concluido ? '<span style="color:#4A7C6F">' + svg("chave", 15) + "Concluído</span>" : "") +
                "</div>" +
                '<button type="button" class="btn-abrir-guia" data-id="' + t.id + '">' + (concluido ? "Rever roteiro" : "Abrir roteiro") + "</button>" +
            "</article>"
        );
    }

    function renderizar() {
        const lista = filtrar();
        if (lista.length === 0) {
            grade.innerHTML = "";
            semResultados.hidden = false;
        } else {
            semResultados.hidden = true;
            grade.innerHTML = lista.map(montarCard).join("");
        }
    }

    function realizarBusca() {
        estado.termo = campoBusca.value.trim();
        renderizar();
    }

    function abrirModal(id) {
        const t = TUTORIAIS.find(function (item) { return item.id === id; });
        if (!t) return;

        const blocoVideo = document.getElementById("bloco-video");
        const iframeVideo = document.getElementById("modal-video-iframe");

        if (blocoVideo && iframeVideo) {
            if (t.videoId && t.videoId.trim() !== "") {
                iframeVideo.src = "https://www.youtube.com/embed/" + t.videoId.trim() + "?rel=0";
                blocoVideo.style.display = "block";
            } else {
                iframeVideo.src = "";
                blocoVideo.style.display = "none";
            }
        }

        const pillCategoria = document.getElementById("modal-categoria");
        pillCategoria.className = PILULA_CATEGORIA[t.categoria];
        pillCategoria.textContent = ROTULO_CATEGORIA[t.categoria];

        document.getElementById("modal-meta").textContent = t.tempo + " • " + t.nivel;
        document.getElementById("modal-titulo").textContent = t.titulo;
        document.getElementById("modal-descricao").textContent = t.descricao;
        document.getElementById("modal-alerta-texto").textContent = t.alerta;

        document.getElementById("modal-ferramentas").innerHTML = t.ferramentas.map(function (f) {
            return '<li><label><input type="checkbox"> ' + f + "</label></li>";
        }).join("");

        document.getElementById("modal-passos").innerHTML = t.passos.map(function (p) {
            return "<li>" + p + "</li>";
        }).join("");

        const btnConcluir = document.getElementById("btn-concluir-reparo");
        btnConcluir.dataset.id = t.id;
        if (concluidos.has(t.id)) {
            btnConcluir.textContent = "Reparo já concluído ✓";
            btnConcluir.disabled = true;
            btnConcluir.style.opacity = "0.75";
        } else {
            btnConcluir.textContent = "Marcar reparo como concluído";
            btnConcluir.disabled = false;
            btnConcluir.style.opacity = "1";
        }

        modalAtual = t.id;
        atualizarAvaliacaoModal();

        modal.classList.add("aberto");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        btnFecharModal.focus();
    }

    function fecharModal() {
        const iframeVideo = document.getElementById("modal-video-iframe");
        if (iframeVideo) {
            iframeVideo.src = "";
        }

        modal.classList.remove("aberto");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    btnBuscar.addEventListener("click", realizarBusca);

    campoBusca.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
            e.preventDefault();
            realizarBusca();
        }
    });

    document.querySelectorAll(".tag-atalho").forEach(function (tag) {
        tag.addEventListener("click", function () {
            campoBusca.value = tag.dataset.termo;
            realizarBusca();
        });
    });

    document.querySelectorAll(".btn-filtro").forEach(function (btn) {
        btn.addEventListener("click", function () {
            aplicarCategoria(btn.dataset.categoria);
            renderizar();
        });
    });

    grade.addEventListener("click", function (e) {
        const btn = e.target.closest(".btn-abrir-guia");
        if (btn) abrirModal(Number(btn.dataset.id));
    });

    btnLimpar.addEventListener("click", function () {
        campoBusca.value = "";
        estado.termo = "";
        aplicarCategoria("todos");
        renderizar();
    });

    btnFecharModal.addEventListener("click", fecharModal);

    modal.addEventListener("click", function (e) {
        if (e.target === modal) fecharModal();
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("aberto")) fecharModal();
    });

    document.getElementById("btn-concluir-reparo").addEventListener("click", function () {
        const id = Number(this.dataset.id);
        concluidos.add(id);
        salvarConcluidos(concluidos);
        this.textContent = "Reparo concluído ✓";
        this.disabled = true;
        this.style.opacity = "0.75";
        renderizar();
    });

    async function alternarFavorito(id) {
        if (!usuarioAtual) {
            window.location.href = "conta.html";
            return;
        }
        if (favoritos.has(id)) {
            favoritos.delete(id);
            renderizar();
            const r = await sb.from("favoritos").delete()
                .eq("usuario_id", usuarioAtual.id).eq("tutorial_id", id);
            if (r.error) { favoritos.add(id); renderizar(); }
        } else {
            favoritos.add(id);
            renderizar();
            const r = await sb.from("favoritos").insert({ usuario_id: usuarioAtual.id, tutorial_id: id });
            if (r.error) { favoritos.delete(id); renderizar(); }
        }
        if (modalAtual === id) atualizarAvaliacaoModal();
        const btnSohFav = document.getElementById("btn-soh-favoritos");
        if (btnSohFav && btnSohFav.classList.contains("ativo")) renderizar();
    }

    grade.addEventListener("click", function (e) {
        const btnFav = e.target.closest(".btn-favorito");
        if (btnFav) {
            e.stopPropagation();
            alternarFavorito(Number(btnFav.dataset.fav));
        }
    });

    async function avaliar(id, nota) {
        if (!usuarioAtual) {
            window.location.href = "conta.html";
            return;
        }
        const r = await sb.from("avaliacoes").upsert(
            { usuario_id: usuarioAtual.id, tutorial_id: id, nota: nota },
            { onConflict: "usuario_id,tutorial_id" }
        );
        if (r.error) return;
        await carregarFavoritosENotas();
        renderizar();
        atualizarAvaliacaoModal();
    }

    function atualizarAvaliacaoModal() {
        const id = modalAtual;
        if (!id) return;
        const btnFav = document.getElementById("btn-fav-modal");
        const favoritado = favoritos.has(id);
        btnFav.classList.toggle("ativo", favoritado);
        btnFav.textContent = favoritado ? "★ Favoritado" : "☆ Favoritar";
        btnFav.dataset.id = id;

        const info = notas[id];
        const minhaNota = info && info.minha ? info.minha : 0;
        document.querySelectorAll("#estrelas-usuario .btn-estrela").forEach(function (estrela) {
            estrela.classList.toggle("preenchida", Number(estrela.dataset.nota) <= minhaNota);
        });

        const notaMedia = document.getElementById("nota-media");
        notaMedia.textContent = info && info.total
            ? "★ " + info.media.toFixed(1) + " — " + info.total + (info.total === 1 ? " avaliação" : " avaliações")
            : "Sem avaliações ainda";

        document.getElementById("avaliacao-dica").textContent = usuarioAtual
            ? (minhaNota ? "Sua nota: " + minhaNota + " estrela(s). Clique para alterar." : "Clique nas estrelas para dar sua nota.")
            : "Entre na sua conta para avaliar este tutorial.";
    }

    document.getElementById("btn-fav-modal").addEventListener("click", function () {
        if (this.dataset.id) alternarFavorito(Number(this.dataset.id));
    });

    document.querySelectorAll("#estrelas-usuario .btn-estrela").forEach(function (estrela) {
        estrela.addEventListener("click", function () {
            if (modalAtual) avaliar(modalAtual, Number(estrela.dataset.nota));
        });
    });

    const btnSohFavoritos = document.getElementById("btn-soh-favoritos");
    if (btnSohFavoritos) {
        btnSohFavoritos.addEventListener("click", function () {
            if (!usuarioAtual) {
                window.location.href = "conta.html";
                return;
            }
            estado.sohFavoritos = !estado.sohFavoritos;
            this.classList.toggle("ativo", estado.sohFavoritos);
            if (estado.sohFavoritos) {
                aplicarCategoria("todos");
                this.classList.add("ativo");
            }
            renderizar();
        });
    }

    async function carregarFavoritosENotas() {
        favoritos.clear();
        Object.keys(notas).forEach(function (k) { delete notas[k]; });
        if (typeof sb === "undefined") return;

        const promessas = [];

        promessas.push(
            sb.from("avaliacoes").select("tutorial_id, nota, usuario_id")
                .then(function (r) {
                    if (r.error || !r.data) return;
                    const temp = {};
                    r.data.forEach(function (a) {
                        if (!temp[a.tutorial_id]) temp[a.tutorial_id] = { soma: 0, total: 0, minha: 0 };
                        temp[a.tutorial_id].soma += a.nota;
                        temp[a.tutorial_id].total += 1;
                        if (usuarioAtual && a.usuario_id === usuarioAtual.id) {
                            temp[a.tutorial_id].minha = a.nota;
                        }
                    });
                    Object.keys(temp).forEach(function (k) {
                        notas[k] = {
                            media: temp[k].soma / temp[k].total,
                            total: temp[k].total,
                            minha: temp[k].minha
                        };
                    });
                })
        );

        if (usuarioAtual) {
            promessas.push(
                sb.from("favoritos").select("tutorial_id").eq("usuario_id", usuarioAtual.id)
                    .then(function (r) {
                        if (r.error || !r.data) return;
                        r.data.forEach(function (f) { favoritos.add(f.tutorial_id); });
                    })
            );
        }

        await Promise.all(promessas);
    }

    const params = new URLSearchParams(window.location.search);
    const buscaUrl = params.get("busca");
    const categoriaUrl = params.get("categoria");

    if (buscaUrl) {
        estado.termo = buscaUrl;
        campoBusca.value = buscaUrl;
    }
    if (categoriaUrl && ROTULO_CATEGORIA[categoriaUrl]) {
        aplicarCategoria(categoriaUrl);
    }

    async function carregarDoBanco() {
        if (typeof sb === "undefined") return false;
        try {
            const resultado = await sb.from('tutoriais')
                .select('id, titulo, descricao, dificuldade, tempo, alerta, icone, palavras_chave, video_id, categorias(chave), etapas(numero,texto), ferramentas(nome,ordem)')
                .eq('status', 'publicado')
                .order('id');

            const dados = resultado.data;
            if (resultado.error || !dados || dados.length === 0) {
                return false;
            }

            TUTORIAIS.length = 0;
            dados.forEach(function (t) {
                TUTORIAIS.push({
                    id: t.id,
                    titulo: t.titulo,
                    descricao: t.descricao,
                    categoria: t.categorias.chave,
                    nivel: t.dificuldade,
                    tempo: t.tempo,
                    alerta: t.alerta,
                    icone: t.icone,
                    palavras: t.palavras_chave,
                    videoId: t.video_id || "",
                    ferramentas: t.ferramentas
                        .slice()
                        .sort(function (a, b) { return a.ordem - b.ordem; })
                        .map(function (f) { return f.nome; }),
                    passos: t.etapas
                        .slice()
                        .sort(function (a, b) { return a.numero - b.numero; })
                        .map(function (e) { return e.texto; })
                });
            });
            return true;
        } catch (e) {
            return false;
        }
    }

    carregarDoBanco().then(function () {
        return carregarFavoritosENotas();
    }).then(function () {
        renderizar();
        const btnSohFav = document.getElementById("btn-soh-favoritos");
        if (btnSohFav) btnSohFav.hidden = !usuarioAtual;
    });
})();