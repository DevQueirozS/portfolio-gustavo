export const profile = {
  name: "Gustavo Queiroz",
  role: "Desenvolvedor web e mobile",
  city: "São José dos Pinhais, PR",
  phone: "5541992889735",
  phoneLabel: "(41) 99288-9735",
  email: "gustavo_qs16@hotmail.com",
  linkedin:
    "https://www.linkedin.com/in/gustavo-souza-%F0%9F%92%BB%F0%9F%91%A8%F0%9F%8F%BD%E2%80%8D%F0%9F%92%BB-52863a1a2/",
  github: [
    { label: "Gustavoqs16", url: "https://github.com/Gustavoqs16" },
    { label: "DevQueirozS", url: "https://github.com/DevQueirozS" },
  ],
  figma: "https://www.figma.com/file/mZ7ooHhSQrIkB2LuH1Cx34/Portfolio",
};

export const apps = [
  {
    name: "360ERP",
    tech: "Flutter",
    url: "https://play.google.com/store/apps/details?id=br.com.x360smarttrade&hl=pt_BR",
    initials: "360",
    bg: "bg-cobalt",
    fg: "text-butter",
  },
  {
    name: "Animal Place",
    tech: "React Native",
    url: "https://play.google.com/store/apps/details?id=animalplace.app&hl=pt_BR",
    initials: "AP",
    bg: "bg-butter",
    fg: "text-ink",
  },
  {
    name: "Boltech Rastreadores",
    tech: "Angular + Ionic",
    url: "https://play.google.com/store/search?q=boltech+rastreadores&c=apps&hl=pt_BR",
    initials: "BT",
    bg: "bg-paper",
    fg: "text-ink",
  },
];

export type Project = {
  title: string;
  status: string;
  summary: string;
  stack: string[];
  url: string;
  linkLabel: string;
};

export const projects: Project[] = [
  {
    title: "360ERP",
    status: "Trabalho",
    summary:
      "Sistema de gestão para transportadoras e comércio: cargas, vendas e e-commerce em um só lugar. Desenvolvo as telas e a integração com o back-end na versão web e no app.",
    stack: ["Angular", "TypeScript", "Ionic", "Flutter"],
    url: "https://dev.360erp.com.br/login",
    linkLabel: "Abrir o sistema",
  },
  {
    title: "Sistema Granero Transportes",
    status: "Manutenção",
    summary:
      "Dei manutenção no sistema de gestão da Granero e criei pequenos projetos para a empresa, em paralelo ao trabalho na 360ERP.",
    stack: ["Front-end", "Node.js", "Manutenção"],
    url: "https://sg.granero.com.br/",
    linkLabel: "Abrir o sistema",
  },
  {
    title: "Navalha App",
    status: "Projeto pessoal",
    summary:
      "Plataforma para barbearias receberem agendamentos online e organizarem a gestão. Cada barbearia ganha uma página pública própria.",
    stack: ["Next.js", "React", "SaaS multi-loja"],
    url: "https://navalha-app-mu.vercel.app/",
    linkLabel: "Ver o projeto",
  },
  {
    title: "Pacific Sheet Metal",
    status: "Projeto internacional",
    summary:
      "Site institucional de uma empresa do Colorado que atende climatização, telhados, calhas e encanamento.",
    stack: ["Site institucional", "Responsivo"],
    url: "https://www.pacificsheetmetal.net/",
    linkLabel: "Ver o site",
  },
  {
    title: "Associação Além da Visão",
    status: "Em desenvolvimento",
    summary:
      "Site de uma associação que promove a inclusão de pessoas com deficiência visual. Terá blog, parceiros, eventos e portal de transparência.",
    stack: ["Acessibilidade", "Web"],
    url: "https://associacaoalemdavisao.org.br/",
    linkLabel: "Ver o site",
  },
  {
    title: "Lion Media",
    status: "Ajustes no site",
    summary:
      "Fiz mudanças no site de uma agência de marketing: seções, textos e ajustes de layout.",
    stack: ["Next.js", "Vercel"],
    url: "https://lion-media-six.vercel.app/",
    linkLabel: "Ver o site",
  },
];

export const jobs = [
  {
    company: "360ERP",
    role: "Desenvolvedor front-end Jr.",
    period: "04/2023 – atualmente",
    text: "Desenvolvo sistemas de gestão de cargas, e-commerce, vendas e transportadoras, na web e no mobile.",
    stack:
      "Angular, TypeScript, SCSS, Ionic, Flutter, Node.js, Chart.js, Figma",
    side: {
      company: "Granero Transportes",
      text: "Em paralelo, mantenho o sistema de gestão e criei pequenos projetos para a empresa.",
    },
  },
  {
    company: "THX Transportes",
    role: "Desenvolvedor front-end Jr.",
    period: "06/2022 – 04/2023",
    text: "Sistemas para gerenciar cargas e a operação da transportadora.",
    stack: "Angular 8, SCSS, TypeScript, Ionic, Node.js, Figma, Jira",
  },
  {
    company: "ZEROTI",
    role: "Desenvolvedor de sistemas Jr.",
    period: "08/2020 – 06/2022",
    text: "Processos BPM/ECM e formulários ligados a eles. Versionamento com Git, metodologias ágeis no Artia e testes de API no Postman.",
    stack: "JavaScript, jQuery, Bootstrap 4, HTML, CSS",
  },
];

export const education = [
  {
    title: "Análise e Desenvolvimento de Sistemas",
    detail: "Graduação",
    period: "2026 – cursando",
  },
  {
    title: "Ciência da Computação",
    detail: "Graduação incompleta",
    period: "02/2019 – 02/2021",
  },
  {
    title: "Robótica Industrial",
    detail: "SENAI",
    period: "04/2018 – 05/2018",
  },
  {
    title: "Ensino médio",
    detail: "Colégio Estadual Antonio Lacerda Braga",
    period: "02/2017 – 12/2018",
  },
];

export const stack = [
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "Flutter",
  "Angular",
  "Ionic",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "NestJS",
  "Express",
  "Tailwind",
  "Figma",
  "Git",
];
