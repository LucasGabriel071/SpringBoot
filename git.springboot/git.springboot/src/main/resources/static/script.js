// --- FUNÇÕES DE UTILITY E MODAL ---

function showMessage(message) {
    document.getElementById('modal-message').textContent = message;
    document.getElementById('custom-modal').classList.remove('hidden');
    document.getElementById('custom-modal').classList.add('flex');
}

function closeModal() {
    document.getElementById('custom-modal').classList.add('hidden');
    document.getElementById('custom-modal').classList.remove('flex');
}

// 1. DADOS MOCKADOS (Simulando a API e o arquivo 'vagas-db.json')
// Este array simula o retorno de um HttpClient.get('./vagas-db.json') em um projeto Angular.
const vagas = [
    {
        "id": 1,
        "titulo": "Desenvolvedor(a) Front-End Angular",
        "empresa": "TechCorp Inovação",
        "localizacao": "Remoto",
        "salario": "R$ 6.000 - R$ 9.000",
        "descricao": "Trabalhar no desenvolvimento e manutenção de aplicações web utilizando Angular 17+ e TypeScript. Requer experiência com RxJS e NgRx. Você será peça chave na evolução dos nossos produtos. Ambiente colaborativo e focado em alta performance.",
        "tipo": "CLT",
        "publicadoEm": "2025-09-20"
    },
    {
        "id": 2,
        "titulo": "Analista de Dados Júnior",
        "empresa": "Data Insights S/A",
        "localizacao": "São Paulo, SP",
        "salario": "R$ 3.500 - R$ 5.000",
        "descricao": "Análise de grandes volumes de dados, criação e manutenção de dashboards (Power BI/Tableau) e suporte à equipe de BI. Conhecimento em SQL e Python é um diferencial. Oferecemos treinamento contínuo e plano de carreira acelerado.",
        "tipo": "PJ",
        "publicadoEm": "2025-09-22"
    },
    {
        "id": 3,
        "titulo": "Engenheiro(a) de Software Pleno - Backend (Java/Spring)",
        "empresa": "FutureCode Systems",
        "localizacao": "Curitiba, PR (Híbrido)",
        "salario": "R$ 8.000 - R$ 12.000",
        "descricao": "Desenvolvimento de APIs RESTful escaláveis com Spring Boot e Java 21+. Experiência com arquitetura de microserviços, filas (Kafka) e AWS. Foco em performance e segurança. Venha trabalhar com tecnologias de ponta!",
        "tipo": "CLT",
        "publicadoEm": "2025-09-25"
    },
    {
        "id": 4,
        "titulo": "Designer UX/UI Sênior",
        "empresa": "Creative Minds Studio",
        "localizacao": "Rio de Janeiro, RJ",
        "salario": "R$ 7.500 - R$ 11.000",
        "descricao": "Liderar o processo de design para novos produtos, desde a pesquisa de usuário até a prototipagem de alta fidelidade no Figma. É essencial ter um portfólio robusto e experiência com design system.",
        "tipo": "CLT",
        "publicadoEm": "2025-09-18"
    },
    {
        "id": 5,
        "titulo": "Estágio em Marketing Digital",
        "empresa": "Growth Hub",
        "localizacao": "Belo Horizonte, MG",
        "salario": "R$ 1.800 - R$ 2.200",
        "descricao": "Auxiliar na criação de conteúdo para redes sociais, gestão de campanhas de e-mail marketing e análise de métricas. Conhecimento básico em Google Analytics é desejável.",
        "tipo": "Estágio",
        "publicadoEm": "2025-09-26"
    }
];

// Seção para injeção de conteúdo (router-outlet)
const contentDiv = document.getElementById('content');

// Função para navegar entre as rotas (routerLink)
function navigate(path) {
    window.location.hash = path;
}

// 2. COMPONENTE: Lista de Vagas (Rota: /)
function renderVacancyList() {
    contentDiv.innerHTML = ''; // Limpa o conteúdo anterior

    // Layout com título e cards
    contentDiv.innerHTML += `
        <h2 class="text-3xl font-bold text-gray-800 mb-6 border-b-4 border-blue-500 pb-2">
            Vagas de Emprego Disponíveis
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${vagas.map(vaga => `
                <!-- Card da Vaga (Simulando um componente 'vacancy-card') -->
                <div class="vacancy-card bg-white p-6 rounded-xl card-shadow flex flex-col justify-between border-t-4 border-blue-500">
                    <div>
                        <h3 class="text-xl font-semibold text-gray-900 mb-2">${vaga.titulo}</h3>
                        <p class="text-sm text-gray-600 mb-1 flex items-center">
                            <span class="mr-2 text-blue-500">🏢</span> ${vaga.empresa}
                        </p>
                        <p class="text-sm text-gray-600 mb-4 flex items-center">
                            <span class="mr-2 text-blue-500">📍</span> ${vaga.localizacao}
                        </p>
                        <div class="flex flex-wrap gap-2 text-xs font-medium mb-4">
                            <span class="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full">${vaga.tipo}</span>
                            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full">${vaga.salario}</span>
                        </div>
                    </div>
                    <!-- Botão que chama a função navigate para mudar de rota -->
                    <button onclick="navigate('/vaga/${vaga.id}')"
                        class="btn-primary mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold shadow-md hover:shadow-lg transition duration-200 w-full text-center">
                        Ver Detalhes
                    </button>
                </div>
            `).join('')}
        </div>
    `;
}

// 3. COMPONENTE: Detalhes da Vaga (Rota: /vaga/:id)
function renderVacancyDetails(id) {
    const vaga = vagas.find(v => v.id === parseInt(id));

    contentDiv.innerHTML = '';

    if (!vaga) {
        // Componente de Erro (Not Found)
        contentDiv.innerHTML = `
            <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative max-w-3xl mx-auto" role="alert">
                <strong class="font-bold">Erro:</strong>
                <span class="block sm:inline">Vaga com ID ${id} não encontrada.</span>
            </div>
            <div class="text-center mt-6">
                <button onclick="navigate('/')"
                    class="bg-gray-500 text-white py-2 px-6 rounded-lg font-semibold hover:bg-gray-600 transition duration-200">
                    Voltar para a Lista de Vagas
                </button>
            </div>
        `;
        return;
    }

    // Renderiza o componente de detalhes
    contentDiv.innerHTML = `
        <div class="max-w-4xl mx-auto bg-white p-8 rounded-xl card-shadow border-t-8 border-blue-600">
            <button onclick="navigate('/')"
                class="text-blue-600 hover:text-blue-800 font-medium mb-4 flex items-center transition duration-150">
                <span class="text-xl mr-2">←</span> Voltar para a Lista
            </button>

            <h2 class="text-4xl font-extrabold text-gray-900 mb-3">${vaga.titulo}</h2>
            <p class="text-xl text-gray-700 mb-6">${vaga.empresa}</p>

            <!-- Detalhes Rápidos (Componente de Badges) -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div class="text-center">
                    <p class="text-xs font-semibold uppercase text-blue-600">Tipo</p>
                    <p class="text-lg font-bold text-gray-800">${vaga.tipo}</p>
                </div>
                <div class="text-center">
                    <p class="text-xs font-semibold uppercase text-blue-600">Salário</p>
                    <p class="text-lg font-bold text-gray-800">${vaga.salario}</p>
                </div>
                <div class="text-center">
                    <p class="text-xs font-semibold uppercase text-blue-600">Localização</p>
                    <p class="text-lg font-bold text-gray-800">${vaga.localizacao}</p>
                </div>
                <div class="text-center">
                    <p class="text-xs font-semibold uppercase text-blue-600">Publicado Em</p>
                    <p class="text-lg font-bold text-gray-800">${vaga.publicadoEm}</p>
                </div>
            </div>

            <!-- Descrição -->
            <h3 class="text-2xl font-bold text-gray-800 mt-8 mb-4 border-b pb-1">Descrição da Vaga</h3>
            <p class="text-gray-700 leading-relaxed whitespace-pre-wrap">${vaga.descricao}</p>

            <!-- Botão de Aplicação -->
            <div class="mt-10 text-center">
                <button
                    onclick="showMessage('Você se candidatou à vaga: ${vaga.titulo} da ${vaga.empresa}.')"
                    class="bg-green-600 text-white text-xl py-3 px-8 rounded-full font-bold shadow-lg hover:bg-green-700 transition duration-300 transform hover:scale-105">
                    Candidatar-se Agora
                </button>
            </div>
        </div>
    `;
}

// 4. FUNÇÃO DE ROTEAMENTO CENTRAL (Simulando o Router do Angular)
function handleRouting() {
    // Pega a parte após o # da URL (ex: #/vaga/1)
    const path = window.location.hash.slice(1) || '/'; 

    if (path === '/' || path === '') {
        // Rota de Listagem de Vagas
        renderVacancyList();
    } else if (path.startsWith('/vaga/')) {
        // Rota de Detalhes da Vaga: /vaga/:id
        const parts = path.split('/');
        const id = parts[2]; 
        if (id) {
            renderVacancyDetails(id);
        } else {
            // Se a rota for /vaga/ sem ID, volta para a lista
            navigate('/');
        }
    } else {
        // Rota não encontrada (404)
        contentDiv.innerHTML = `
            <div class="text-center p-12">
                <h2 class="text-5xl font-extrabold text-gray-800">404</h2>
                <p class="text-xl text-gray-600 mt-2">Página não encontrada!</p>
                <button onclick="navigate('/')" class="mt-6 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Ir para Home
                </button>
            </div>
        `;
    }
}

// Escuta mudanças na hash da URL para acionar o roteamento (semelhante ao que o Angular faz)
window.addEventListener('hashchange', handleRouting);

// Inicializa o roteamento na primeira carga da página
window.onload = handleRouting;
