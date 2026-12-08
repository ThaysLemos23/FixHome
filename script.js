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
            palavras: "pia vazamento agua sifao registro banheiro torneira"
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
            ferramentas: ["Chave de fenda", "Balde", "Rag"],
            passos: [
                "Feche o registro de água do tanque de descarga.",
                "Abra a tampa do tanque e verifique se a boia está regulada na altura correta.",
                "Inspecione a borracha de vedação do fundo: se estiver gasta, substitua-a.",
                "Recoloque a tampa, abra o registro e teste o acionamento da descarga.",
                "Confira por alguns minutos se a água para de escorrer sozinha."
            ],
            palavras: "descarga vaso tanque vazamento banheiro boia"
        },
        {
            id: 3,
            categoria: "banheiro",
            icone: "raio",
            titulo: "Chuveiro só sai água fria",
            descricao: "Na maioria dos casos a resistência do chuveiro queimou ou o disjuntor do chuveiro desarmou. Veja como testar com segurança.",
            tempo: "25 min",
            nivel: "Médio",
            alerta: "RISCO ELÉTRICO: desligue o disjuntor do chuveiro antes de qualquer inspeção e nunca toque nos contatos com as mãos molhadas.",
            ferramentas: ["Chave de fenda", "Multímetro (opcional)", "Pano seco"],
            passos: [
                "Desligue o disjuntor do chuveiro no quadro elétrico.",
                "Retire a tampa do chuveiro e observe a resistência: se estiver rompida ou com marcas de queimado, substitua-a.",
                "Verifique se o disjuntor do chuveiro está posicionado corretamente no quadro.",
                "Confira se a chave seletora (verão/inverno) está na posição correta.",
                "Recoloque a tampa, religue o disjuntor e teste o aquecimento."
            ],
            palavras: "chuveiro frio resistencia agua quente banheiro disjuntor"
        },
        {
            id: 4,
            categoria: "cozinha",
            icone: "fogo",
            titulo: "Boca do fogão entupida",
            descricao: "Restos de comida e gordura bloqueiam os furinhos da boca do fogão. A limpeza evita chama fraca e gás acumulado.",
            tempo: "20 min",
            nivel: "Fácil",
            alerta: "Mantenha o registro de gás fechado durante toda a limpeza e não ligue o fogão até a boca secar por completo.",
            ferramentas: ["Agente desengordurante", "Escova pequena ou palito", "Pano úmido", "Agua morna"],
            passos: [
                "Feche o registro de gás e remova a boca do fogão.",
                "Deixe a boca de molho em água morna com desengordurante por 15 minutos.",
                "Escove suavemente os furinhos com a escova ou o palito para desobstruir.",
                "Enxague, seque bem com o pano e recoloque a boca no lugar.",
                "Abra o registro e teste a chama: ela deve estar azul e uniforme."
            ],
            palavras: "fogao boca entupida cozinha gás chama limpeza"
        },
        {
            id: 5,
            categoria: "cozinha",
            icone: "alerta",
            titulo: "Cheiro de gás no ambiente",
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
            palavras: "gás cheiro vazamento fogao cozinha segurança emergencia"
        },
        {
            id: 6,
            categoria: "cozinha",
            icone: "gotas",
            titulo: "Torneira da cozinha pingando",
            descricao: "Gotas constantes na torneira indicam desgaste na vedação interna. A troca da cartucho resolve o problema.",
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
            palavras: "torneira pia pingando cozinha vazamento cartucho"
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
            palavras: "disjuntor quadro luz elétrica curto energia"
        },
        {
            id: 8,
            categoria: "geral",
            icone: "sol",
            titulo: "Lâmpada pisca ao acender",
            descricao: "Lâmpada piscando costuma ser contato folgado no soquete ou lâmpada com defeito. Confira os passos com segurança.",
            tempo: "15 min",
            nivel: "Fácil",
            alerta: "Desligue o interruptor e, se possível, o disjuntor do ambiente antes de mexer no soquete.",
            ferramentas: ["Chave de fenda isolada", "Lâmpada nova"],
            passos: [
                "Desligue o interruptor e verifique se a lâmpada está realmente fria.",
                "Retire a lâmpada e confira se os contatos do soquete estão limpos e bem posicionados.",
                "Aperte levemente os contatos internos do soquete com a chave de fenda isolada.",
                "Troque a lâmpada por uma nova para descartar defeito da lâmpada antiga.",
                "Ligue o interruptor e teste. Se piscar ainda assim, revise a instalação com um eletricista."
            ],
            palavras: "lampada pisca luz soquete interruptor elétrica"
        }
    ];

    const estado = { categoria: "todos", termo: "" };

    const grade = document.getElementById("grade-tutoriais");
    const semResultados = document.getElementById("sem-resultados");
    const campoBusca = document.getElementById("campo-busca");
    const btnBuscar = document.getElementById("btn-buscar");
    const btnLimpar = document.getElementById("btn-limpar-busca");
    const modal = document.getElementById("modal-tutorial");
    const btnFecharModal = document.getElementById("btn-fechar-modal");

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
        } catch (e) { /* armazenamento indisponível */ }
    }

    const concluidos = carregarConcluidos();

    function filtrar() {
        const termo = normalizar(estado.termo);
        return TUTORIAIS.filter(function (t) {
            const passaCategoria = estado.categoria === "todos" || t.categoria === estado.categoria;
            if (!passaCategoria) return false;
            if (!termo) return true;
            const alvo = normalizar(t.titulo + " " + t.descricao + " " + t.palavras + " " + ROTULO_CATEGORIA[t.categoria]);
            return alvo.indexOf(termo) !== -1;
        });
    }

    function montarCard(t) {
        const concluido = concluidos.has(t.id);
        return (
            '<article class="card-tutorial">' +
                '<div class="card-topo">' +
                    '<div class="card-icone" style="background-color:' + FUNDO_ICONE[t.categoria] + '">' + svg(t.icone, 22) + "</div>" +
                    '<span class="card-tag-comodo">' + ROTULO_CATEGORIA[t.categoria] + "</span>" +
                "</div>" +
                "<h3>" + t.titulo + "</h3>" +
                "<p>" + t.descricao + "</p>" +
                '<div class="card-infos">' +
                    "<span>" + svg("relogio", 15) + t.tempo + "</span>" +
                    "<span>" + svg("nivel", 15) + "Nível: " + t.nivel + "</span>" +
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

    function rolarParaGuias() {
        const alvo = document.getElementById("guias");
        if (alvo && alvo.scrollIntoView) {
            alvo.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    function realizarBusca() {
        estado.termo = campoBusca.value.trim();
        renderizar();
        rolarParaGuias();
    }

    function abrirModal(id) {
        const t = TUTORIAIS.find(function (item) { return item.id === id; });
        if (!t) return;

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

        modal.classList.add("aberto");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        btnFecharModal.focus();
    }

    function fecharModal() {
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
            document.querySelectorAll(".btn-filtro").forEach(function (b) { b.classList.remove("ativo"); });
            btn.classList.add("ativo");
            estado.categoria = btn.dataset.categoria;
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
        estado.categoria = "todos";
        document.querySelectorAll(".btn-filtro").forEach(function (b) {
            b.classList.toggle("ativo", b.dataset.categoria === "todos");
        });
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

    renderizar();
})();