import heroBranding from '@/assets/images/alume/service-branding-hero.webp';
import brandingFeature from '@/assets/images/alume/service-branding-feature.webp';
import heroSocial from '@/assets/images/alume/service-midia-social-hero.webp';
import socialFeature from '@/assets/images/alume/service-midia-social-feature.webp';
import heroTraffic from '@/assets/images/alume/service-trafego-pago-hero.webp';
import trafficFeature from '@/assets/images/alume/service-trafego-pago-feature.webp';
import heroAudiovisual from '@/assets/images/alume/service-audiovisual-hero.webp';
import audiovisualFeature from '@/assets/images/alume/service-audiovisual-feature.webp';
import heroConsulting from '@/assets/images/alume/service-consultoria-hero.webp';
import consultingFeature from '@/assets/images/alume/service-consultoria-feature.webp';
import heroPhotography from '@/assets/images/alume/service-fotografia-hero.webp';
import photographyFeature from '@/assets/images/alume/service-fotografia-feature.webp';
import heroWebsites from '@/assets/images/alume/service-criacao-de-sites-hero.webp';
import websitesFeature from '@/assets/images/alume/service-criacao-de-sites-feature.webp';

export interface ServicePage {
    slug: string;
    shortTitle: string;
    bandTitle: string;
    bandAccent: string;
    bandDescription: string;
    heroTitle: string;
    heroDescription: string;
    cta: string;
    introTitle: string;
    introAccent: string;
    introDescription: string;
    offerings: { title: string; description: string }[];
    suitedTitle: string;
    suitedDescription: string;
    approachTitle: string;
    approachAccent: string | string[];
    approachDescription: string;
    closingTitle: string;
    closingAccent: string;
    closingDescription: string;
    heroImage: ImageMetadata;
    featureImage: ImageMetadata;
}

export const services: ServicePage[] = [
    {
        slug: 'branding',
        introAccent: 'marca bonita',
        approachAccent: 'estética',
        closingAccent: 'percebida do jeito certo',
        bandTitle: 'Branding e',
        bandAccent: 'Identidade Visual',
        bandDescription: 'Marca e identidade visual para deixar sua empresa mais reconhecida.',
        shortTitle: 'Branding e Identidade Visual',
        heroTitle: 'Sua marca precisa ser percebida antes de ser escolhida.',
        heroDescription:
            'Branding e identidade visual para empresas que querem ser reconhecidas pelo que têm de mais forte.',
        cta: 'Quero Branding e Identidade Visual',
        introTitle: 'Não é só sobre ter uma marca bonita.',
        introDescription:
            'Ela aparece no jeito de se apresentar, falar, vender e ser lembrada.\n\nA ALUME cria identidades visuais e estratégias de marca para empresas que precisam de uma imagem mais forte, própria e alinhada ao que realmente entregam.',
        offerings: [
            {
                title: 'Naming',
                description:
                    'Criação ou direcionamento de nomes para marcas, produtos ou serviços, considerando sonoridade, posicionamento, memorabilidade e coerência com a proposta do negócio.',
            },
            {
                title: 'Logotipo',
                description:
                    'Desenvolvimento da representação visual principal da marca, com estética, personalidade e aplicações pensadas para diferentes contextos.',
            },
            {
                title: 'Brandbook',
                description:
                    'Organização das diretrizes visuais da marca, incluindo usos corretos, variações, cores, tipografia e orientações para manter consistência.',
            },
            {
                title: 'Aplicações da marca',
                description:
                    'Criação de exemplos práticos de uso da identidade em materiais digitais, gráficos, apresentações, redes sociais e outros pontos de contato.',
            },
            {
                title: 'Materiais institucionais',
                description:
                    'Desenvolvimento de peças que ajudam a apresentar a marca com mais profissionalismo, como apresentações, papelaria, materiais comerciais e institucionais.',
            },
            {
                title: 'Peças gráficas e digitais',
                description:
                    'Criação de materiais visuais para campanhas, comunicação digital, impressos, apresentações, banners, folders e outras aplicações da identidade.',
            },
            {
                title: 'Direção visual da marca',
                description:
                    'Definição de um caminho estético para orientar como a marca deve aparecer, comunicar e manter unidade visual em diferentes canais.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Para empresas que estão criando uma nova marca, renovando sua identidade visual ou sentindo que a comunicação atual já não representa o momento do negócio.\n\nIndicado para marcas que querem transmitir mais valor, profissionalismo, personalidade e reconhecimento no mercado.',
        approachTitle: 'Estratégia visual antes da estética.',
        approachDescription:
            'Antes de desenhar, entendemos o posicionamento, o público e a percepção que a marca precisa construir. Depois, transformamos essa direção em identidade visual, linguagem e aplicações.\n\nO resultado é uma marca com mais unidade, presença e segurança para aparecer em diferentes canais.',
        closingTitle: 'Sua marca está pronta para ser percebida do jeito certo?',
        closingDescription: 'Vamos conversar sobre o próximo passo da sua identidade.',
        heroImage: heroBranding,
        featureImage: brandingFeature,
    },
    {
        slug: 'midia-social',
        introAccent: 'com intenção',
        approachAccent: ['estratégia', 'conteúdo'],
        closingAccent: 'redes sociais',
        bandTitle: 'Gestão de',
        bandAccent: 'Mídias Sociais',
        bandDescription:
            'Redes sociais com planejamento, conteúdo e uma linha de comunicação que faça sentido.',
        shortTitle: 'Gestão de Mídias Sociais',
        heroTitle: 'Redes sociais com direção, não apenas frequência.',
        heroDescription:
            'Conteúdo, planejamento e presença digital para marcas que querem aparecer com consistência, se comunicar melhor e criar uma relação mais próxima com o público.',
        cta: 'Quero Gestão de Mídias Sociais',
        introTitle: 'Sua marca precisa postar com intenção.',
        introDescription:
            'Estar nas redes é importante. Mas publicar sem estratégia vira só mais um post no feed.\n\nA ALUME organiza planejamento, conteúdo, direção visual, legendas e calendário editorial para que cada publicação tenha motivo, linguagem e conexão com o que a marca quer construir.',
        offerings: [
            {
                title: 'Planejamento de conteúdo',
                description:
                    'Organização estratégica dos temas, formatos e mensagens que serão trabalhados nas redes sociais da marca, considerando objetivos, público, posicionamento e calendário comercial.',
            },
            {
                title: 'Criação de posts',
                description:
                    'Desenvolvimento de peças visuais para alimentar os canais digitais com uma comunicação mais profissional, coerente e alinhada à identidade da marca.',
            },
            {
                title: 'Calendário editorial',
                description:
                    'Planejamento das publicações ao longo do mês para manter frequência, organização e intenção em cada conteúdo publicado.',
            },
            {
                title: 'Legendas',
                description:
                    'Criação de textos alinhados ao tom de voz da marca, com mensagens claras, estratégicas e direcionadas ao público.',
            },
            {
                title: 'Direção visual para redes sociais',
                description:
                    'Definição de uma linha visual para que os conteúdos tenham unidade, personalidade e reconhecimento de marca.',
            },
            {
                title: 'Campanhas para redes sociais',
                description:
                    'Criação de conteúdos e peças específicas para divulgar produtos, serviços, datas comerciais, lançamentos ou ações estratégicas.',
            },
            {
                title: 'Acompanhamento de performance',
                description:
                    'Análise dos conteúdos publicados para entender desempenho, identificar oportunidades e ajustar a comunicação quando necessário.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Para empresas que querem fortalecer sua presença digital, melhorar a qualidade dos conteúdos e se comunicar com mais consistência nas redes sociais.\n\nIndicado para marcas que já publicam, mas sentem que a comunicação está sem direção, sem identidade ou sem conexão clara com o público.',
        approachTitle: 'Primeiro a estratégia. Depois o conteúdo.',
        approachDescription:
            'Antes de criar, entendemos a marca, o público, os objetivos e o tom de comunicação. A partir disso, construímos um caminho de conteúdo mais alinhado ao que a empresa quer transmitir.\n\nA ideia não é apenas preencher o feed. É construir presença.',
        closingTitle: 'Vamos dar mais direção para suas redes sociais?',
        closingDescription: 'Fale com a ALUME e comece uma comunicação mais estratégica.',
        heroImage: heroSocial,
        featureImage: socialFeature,
    },
    {
        slug: 'trafego-pago',
        introAccent: 'só impulsionar',
        approachAccent: 'antes do investimento',
        closingAccent: 'diante do público certo',
        bandTitle: 'Gestão de',
        bandAccent: 'Tráfego Pago',
        bandDescription: 'Campanhas pagas com público, canal e mensagem bem definidos.',
        shortTitle: 'Gestão de Tráfego Pago',
        heroTitle: 'Sua marca está no caminho de quem está pronto para encontrar você?',
        heroDescription:
            'Sites profissionais, responsivos e bem estruturados para empresas que querem causar uma boa primeira impressão e gerar mais confiança.',
        cta: 'Quero Gestão de Tráfego Pago',
        introTitle: 'Tráfego pago não é só impulsionar.',
        introDescription:
            'Campanhas eficientes precisam de planejamento, segmentação, criativos, análise e acompanhamento. O objetivo não é aparecer mais. É aparecer melhor.\n\nA ALUME planeja e gerencia campanhas para atrair públicos mais qualificados e direcionar a comunicação conforme o objetivo da empresa.',
        offerings: [
            {
                title: 'Google Ads',
                description:
                    'Campanhas para aparecer em momentos de busca, quando o público procura por produtos, serviços ou soluções relacionadas à empresa.',
            },
            {
                title: 'Meta Ads',
                description:
                    'Planejamento de campanhas para Facebook e Instagram, conectando a marca ao público por meio de anúncios visuais, estratégicos e segmentados.',
            },
            {
                title: 'Instagram Ads',
                description:
                    'Criação e gestão de campanhas voltadas para fortalecer presença, divulgar ofertas, gerar interesse e direcionar o público para canais de contato.',
            },
            {
                title: 'Facebook Ads',
                description:
                    'Campanhas para alcançar públicos específicos, ampliar reconhecimento e fortalecer a comunicação da marca dentro da plataforma.',
            },
            {
                title: 'YouTube',
                description:
                    'Anúncios em vídeo para marcas que querem trabalhar alcance, lembrança e comunicação audiovisual em uma das maiores plataformas de conteúdo.',
            },
            {
                title: 'LinkedIn',
                description:
                    'Campanhas para empresas que querem se comunicar com públicos profissionais, decisores, segmentos específicos ou mercados B2B.',
            },
            {
                title: 'Planejamento de mídia',
                description:
                    'Definição dos canais, formatos, verba, públicos e objetivos para que o investimento aconteça com mais direção.',
            },
            {
                title: 'Acompanhamento de campanhas',
                description:
                    'Monitoramento dos anúncios para avaliar desempenho, identificar ajustes e melhorar a comunicação ao longo da veiculação.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Para empresas que querem atrair pessoas mais qualificadas, divulgar produtos, fortalecer campanhas, aumentar visibilidade ou direcionar o público para WhatsApp, site ou landing page.\n\nIndicado para marcas que já investem em anúncios, mas querem organizar melhor verba, mensagens e públicos.',
        approachTitle: 'Mídia paga com estratégia antes do investimento.',
        approachDescription:
            'Antes de colocar uma campanha no ar, entendemos o objetivo, o público e a melhor forma de abordagem. Depois, acompanhamos os anúncios para ajustar rotas e melhorar a comunicação.',
        closingTitle: 'Vamos colocar sua marca diante do público certo?',
        closingDescription: 'Vamos conversar sobre o próximo passo da sua mídia paga.',
        heroImage: heroTraffic,
        featureImage: trafficFeature,
    },
    {
        slug: 'audiovisual',
        introAccent: 'comunicação em experiência',
        approachAccent: 'ter uma intenção',
        closingAccent: 'mensagem em movimento',
        bandTitle: 'Produção',
        bandAccent: 'Audiovisual',
        bandDescription:
            'Vídeos, imagens e conteúdos em movimento para apresentar ideias com mais força.',
        shortTitle: 'Produção Audiovisual',
        heroTitle: 'Ideias ganham força quando viram imagem, som e movimento.',
        heroDescription:
            'Vídeos, imagens e conteúdos em movimento para marcas que precisam apresentar ideias com mais força.',
        cta: 'Quero Produção Audiovisual',
        introTitle: 'O audiovisual transforma a comunicação em experiência.',
        introDescription:
            'Um bom vídeo aproxima, dá ritmo à mensagem e ajuda o público a entender melhor o que a marca quer dizer.\n\nA ALUME atua da ideia à edição final, criando conteúdos para campanhas, redes sociais, lançamentos e fortalecimento de marca.',
        offerings: [
            {
                title: 'Roteiros',
                description:
                    'Construção da ideia central do vídeo, organização da mensagem e definição do caminho narrativo para comunicar com clareza.',
            },
            {
                title: 'Storyboards',
                description:
                    'Planejamento visual das cenas, enquadramentos e sequência do conteúdo para orientar a produção antes da captação.',
            },
            {
                title: 'Captação de imagem',
                description:
                    'Registro profissional das cenas, pessoas, produtos, ambientes ou ações que farão parte do conteúdo audiovisual.',
            },
            {
                title: 'Captação de som',
                description:
                    'Cuidado com áudio, falas, ambientes e elementos sonoros para que o conteúdo tenha mais qualidade e profissionalismo.',
            },
            {
                title: 'Edição',
                description:
                    'Organização das cenas, cortes, ritmo, trilha, textos e elementos visuais para transformar a captação em conteúdo final.',
            },
            {
                title: 'Pós-produção',
                description:
                    'Finalização do material com ajustes de cor, som, ritmo, identidade visual e adequações para os canais de divulgação.',
            },
            {
                title: 'Animações e efeitos visuais',
                description:
                    'Criação de elementos gráficos, textos animados, transições e efeitos que ajudam a reforçar a mensagem e deixar o conteúdo mais dinâmico.',
            },
            {
                title: 'Conteúdos para campanhas e redes sociais',
                description:
                    'Adaptação dos vídeos para diferentes formatos, como reels, stories, anúncios, vídeos institucionais, materiais de lançamento e campanhas digitais.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Indicado para marcas que querem deixar a comunicação mais viva, envolvente e preparada para prender atenção.',
        approachTitle: 'Cada vídeo precisa ter uma intenção.',
        approachDescription:
            'Antes da produção, entendemos o objetivo do conteúdo, o público e a mensagem principal. A partir disso, criamos uma direção para que o vídeo tenha estética, clareza e função dentro da comunicação da marca.',
        closingTitle: 'Vamos transformar sua mensagem em movimento?',
        closingDescription: 'Fale com a ALUME e comece sua produção audiovisual.',
        heroImage: heroAudiovisual,
        featureImage: audiovisualFeature,
    },
    {
        slug: 'consultoria',
        introAccent: 'começar criando mais peças',
        approachAccent: 'da execução',
        closingAccent: 'movimento da sua marca',
        bandTitle: 'Consultoria de',
        bandAccent: 'Marketing Estratégico',
        bandDescription:
            'Um olhar estratégico para organizar prioridades e definir o próximo passo.',
        shortTitle: 'Consultoria de Marketing Estratégico',
        heroTitle: 'Antes de comunicar mais, entenda melhor o caminho.',
        heroDescription:
            'Consultoria para empresas que precisam organizar o marketing, clarear decisões e construir uma comunicação mais estratégica.',
        cta: 'Quero Consultoria de Marketing',
        introTitle: 'Nem toda marca precisa começar criando mais peças.',
        introDescription:
            'Às vezes, antes de criar, a marca precisa parar, olhar para o que já existe e entender o que realmente precisa mudar.\n\nA consultoria da ALUME ajuda a organizar prioridades, identificar oportunidades e definir um caminho mais claro para o marketing.',
        offerings: [
            {
                title: 'Diagnóstico de marketing',
                description:
                    'Análise do momento atual da marca, seus canais, sua comunicação e os principais pontos que precisam de atenção.',
            },
            {
                title: 'Planejamento estratégico',
                description:
                    'Organização de objetivos, prioridades, ações e caminhos para que o marketing tenha mais clareza e direção.',
            },
            {
                title: 'Direcionamento de comunicação',
                description:
                    'Definição de mensagens, abordagens e linguagem para que a marca se comunique de forma mais coerente com seu público.',
            },
            {
                title: 'Análise de presença digital',
                description:
                    'Avaliação dos canais digitais da empresa, identificando oportunidades de melhoria em conteúdo, posicionamento, consistência e experiência.',
            },
            {
                title: 'Posicionamento de marca',
                description:
                    'Clareza sobre como a marca quer ser percebida, quais diferenciais precisa reforçar e que espaço deseja ocupar no mercado.',
            },
            {
                title: 'Plano de ação',
                description:
                    'Criação de um caminho prático com próximos passos, prioridades e ações recomendadas para evoluir a comunicação.',
            },
            {
                title: 'Orientação para campanhas',
                description:
                    'Direcionamento estratégico para campanhas, lançamentos, datas comerciais ou ações específicas de marketing.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Para empresas que sentem que o marketing está sem direção, precisam organizar ações, melhorar posicionamento ou tomar decisões com mais clareza.\n\nIndicado para marcas que querem começar a investir em marketing, mas ainda não sabem por onde começar.',
        approachTitle: 'Diagnóstico antes da execução.',
        approachDescription:
            'Primeiro entendemos a empresa, o mercado, o público e os canais atuais. Depois, organizamos os principais pontos de melhoria e definimos um caminho mais estratégico para a comunicação.',
        closingTitle: 'Vamos organizar o próximo movimento da sua marca?',
        closingDescription: 'Vamos conversar sobre o que sua marca precisa agora.',
        heroImage: heroConsulting,
        featureImage: consultingFeature,
    },
    {
        slug: 'fotografia',
        introAccent: 'também se comunica',
        approachAccent: 'intenção de marca',
        closingAccent: 'valorizam sua marca',
        bandTitle: 'Ensaios',
        bandAccent: 'Fotográficos',
        bandDescription: 'Imagens profissionais para marcas que precisam se apresentar melhor.',
        shortTitle: 'Ensaios Fotográficos',
        heroTitle: 'Imagens profissionais para marcas que precisam se apresentar melhor.',
        heroDescription:
            'Ensaios fotográficos para empresas, profissionais, produtos, serviços e conteúdos de marca.',
        cta: 'Quero Ensaios Fotográficos',
        introTitle: 'A imagem da sua marca também se comunica.',
        introDescription:
            'Uma boa foto muda a forma como a marca é percebida antes mesmo da primeira conversa.\n\nA ALUME realiza ensaios alinhados à identidade da marca, valorizando pessoas, produtos, serviços e ambientes.',
        offerings: [
            {
                title: 'Fotos profissionais',
                description:
                    'Produção de imagens com direção, qualidade visual e intenção de comunicação para fortalecer a apresentação da marca.',
            },
            {
                title: 'Fotos institucionais',
                description:
                    'Registros voltados para apresentar empresa, equipe, ambiente, bastidores ou estrutura com mais profissionalismo.',
            },
            {
                title: 'Fotos para redes sociais',
                description:
                    'Imagens pensadas para alimentar canais digitais com mais personalidade, consistência e valor visual.',
            },
            {
                title: 'Fotos de produtos ou serviços',
                description:
                    'Produção de imagens para apresentar melhor o que a empresa oferece, valorizando detalhes, uso, diferenciais e contexto.',
            },
            {
                title: 'Fotos para campanhas',
                description:
                    'Imagens criadas para apoiar campanhas, lançamentos, datas comerciais, anúncios ou materiais de divulgação.',
            },
            {
                title: 'Direção criativa',
                description:
                    'Orientação sobre cenário, composição, enquadramento, linguagem visual e intenção estética do ensaio.',
            },
            {
                title: 'Imagens para materiais digitais',
                description:
                    'Fotos preparadas para uso em sites, apresentações, posts, campanhas, banners e outros materiais de comunicação.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Indicado para marcas que querem trocar imagens sem identidade por uma apresentação visual mais própria, profissional e marcante.',
        approachTitle: 'Fotografia com intenção de marca.',
        approachDescription:
            'Antes do ensaio, entendemos o objetivo das imagens e como elas serão usadas. Assim, a produção já nasce alinhada à comunicação, ao posicionamento e à identidade visual da empresa.',
        closingTitle: 'Vamos criar imagens que valorizam sua marca?',
        closingDescription: 'Fale com a ALUME e conte sobre o ensaio que sua empresa precisa.',
        heroImage: heroPhotography,
        featureImage: photographyFeature,
    },
    {
        slug: 'criacao-de-sites',
        introAccent: 'página no ar',
        approachAccent: 'mesmo caminho',
        closingAccent: 'presença digital mais profissional',
        bandTitle: 'Criação de',
        bandAccent: 'Sites',
        bandDescription: 'Sites pensados para gerar boa impressão, clareza e confiança.',
        shortTitle: 'Criação de Sites',
        heroTitle: 'Seu site precisa apresentar sua marca com clareza e presença.',
        heroDescription:
            'Sites profissionais, responsivos e bem estruturados para empresas que querem fortalecer sua presença digital e gerar mais confiança.',
        cta: 'Quero Criação de Sites',
        introTitle: 'Um site é mais do que uma página no ar.',
        introDescription:
            'Ele é um dos principais pontos de contato entre a marca e o público. É onde a empresa apresenta sua história, seus serviços e os caminhos para iniciar uma conversa.\n\nA ALUME desenvolve sites organizados, responsivos e alinhados à identidade da marca.',
        offerings: [
            {
                title: 'Sites institucionais',
                description:
                    'Criação de sites para apresentar empresas, serviços, diferenciais, história, equipe, portfólio e canais de contato de forma profissional.',
            },
            {
                title: 'Landing pages',
                description:
                    'Desenvolvimento de páginas mais objetivas, pensadas para campanhas, captação de leads, divulgação de serviços ou ações específicas.',
            },
            {
                title: 'Web design',
                description:
                    'Construção visual da interface, considerando estética, organização, leitura, usabilidade e identidade da marca.',
            },
            {
                title: 'Estrutura responsiva',
                description:
                    'Adaptação do site para funcionar bem em diferentes dispositivos, como celular, tablet e computador.',
            },
            {
                title: 'Organização de conteúdo',
                description:
                    'Estruturação das informações para que o visitante encontre o que precisa com facilidade e entenda melhor a proposta da marca.',
            },
            {
                title: 'Apresentação de produtos e serviços',
                description:
                    'Criação de seções específicas para explicar o que a empresa oferece de forma clara, objetiva e estratégica.',
            },
            {
                title: 'Integração com canais de contato',
                description:
                    'Conexão do site com WhatsApp, formulário, e-mail, redes sociais ou outros canais importantes para atendimento e conversão.',
            },
        ],
        suitedTitle: 'Para quem esse serviço?',
        suitedDescription:
            'Para empresas que precisam criar um site profissional, substituir um site antigo, apresentar melhor seus serviços ou fortalecer a presença digital.\n\nIndicado para marcas que querem uma página mais estratégica para campanhas, lançamentos ou captação de contatos.',
        approachTitle: 'Estrutura, estética e mensagem no mesmo caminho.',
        approachDescription:
            'Antes de criar o site, organizamos as informações principais da empresa, entendemos o objetivo da página e construímos uma estrutura que facilite a navegação e valorize a marca.',
        closingTitle: 'Vamos construir uma presença digital mais profissional?',
        closingDescription: 'Fale com a ALUME e conte sobre o site que sua empresa precisa.',
        heroImage: heroWebsites,
        featureImage: websitesFeature,
    },
];

export function getService(slug: string) {
    return services.find((service) => service.slug === slug);
}
