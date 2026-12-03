// Dados iniciais fictícios da Omnes Viae (4 agências e 12 modelos)
// Para cada modelo, basta salvar a foto em public/assets/imagens/ com o nome indicado no campo "imagem".
// Enquanto o arquivo não existir, o site mostra o placeholder automaticamente.

let AGENCIAS_OMNES_VIAE = [
  {
    id: "ag-01",
    nome: "Atelier Via Milano",
    cidade: "Milão / São Paulo",
    especialidadeDestaque: "Editorial & Alta-Costura",
    descricao:
      "Agência parceira focada em retratos editoriais, campanhas de moda de luxo e estética clássica contemporânea."
  },
  {
    id: "ag-02",
    nome: "Casa Lumière",
    cidade: "Paris / Rio de Janeiro",
    especialidadeDestaque: "Beleza & Campanhas",
    descricao:
      "Curadoria de rostos expressivos para campanhas de fragrâncias, maquiagem, joalheria e editoriais de revista."
  },
  {
    id: "ag-03",
    nome: "Studio Vértice",
    cidade: "Nova York / São Paulo",
    especialidadeDestaque: "Passarela & Conceitual",
    descricao:
      "Talentos com presença de passarela, postura cênica e visual marcante para desfiles e produções conceituais."
  },
  {
    id: "ag-04",
    nome: "Núcleo Solis",
    cidade: "Lisboa / São Paulo",
    especialidadeDestaque: "Comercial & Lifestyle",
    descricao:
      "Perfis versáteis para campanhas comerciais sofisticadas, marcas autorais e produções audiovisuais."
  }
];

let MODELOS_OMNES_VIAE = [
  // Agência 01: Atelier Via Milano (3 modelos)
  {
    id: "mod-01",
    agenciaId: "ag-01",
    nome: "Clara Valente",
    especialidades: ["Editorial", "Alta-Costura"],
    altura: "1,79 m",
    cidade: "São Paulo",
    imagem: "assets/imagens/clara-valente.jpg",
    placeholderTitulo: "Placeholder 01 — Clara Valente",
    placeholderNota: "Retrato editorial P&B / sépia • Atelier Via Milano",
    bio: "Presença serena e traços marcantes voltados para editoriais impressos e campanhas sazonais."
  },
  {
    id: "mod-02",
    agenciaId: "ag-01",
    nome: "Lorenzo Conti",
    especialidades: ["Editorial", "Campanha"],
    altura: "1,87 m",
    cidade: "Milão",
    imagem: "assets/imagens/lorenzo-conti.jpg",
    placeholderTitulo: "Placeholder 02 — Lorenzo Conti",
    placeholderNota: "Alfaiataria & estúdio • Atelier Via Milano",
    bio: "Perfil clássico com forte apelo para alfaiataria, campanhas de inverno e retratos de estúdio."
  },
  {
    id: "mod-03",
    agenciaId: "ag-01",
    nome: "Helena Prado",
    especialidades: ["Alta-Costura", "Passarela"],
    altura: "1,80 m",
    cidade: "São Paulo",
    imagem: "assets/imagens/helena-prado.jpg",
    placeholderTitulo: "Placeholder 03 — Helena Prado",
    placeholderNota: "Silhueta & movimento • Atelier Via Milano",
    bio: "Porte elegante e caminhada firme para coleções autorais e produções de alto contraste."
  },

  // Agência 02: Casa Lumière (3 modelos)
  {
    id: "mod-04",
    agenciaId: "ag-02",
    nome: "Amélie Moreau",
    especialidades: ["Beleza", "Editorial"],
    altura: "1,76 m",
    cidade: "Paris",
    imagem: "assets/imagens/amelie-moreau.jpg",
    placeholderTitulo: "Placeholder 04 — Amélie Moreau",
    placeholderNota: "Close de beleza • Casa Lumière",
    bio: "Expressão sutil e luminosidade natural ideais para campanhas de pele, fragrâncias e joias."
  },
  {
    id: "mod-05",
    agenciaId: "ag-02",
    nome: "Rafael Mendes",
    especialidades: ["Campanha", "Beleza"],
    altura: "1,85 m",
    cidade: "Rio de Janeiro",
    imagem: "assets/imagens/rafael-mendes.jpg",
    placeholderTitulo: "Placeholder 05 — Rafael Mendes",
    placeholderNota: "Retrato de campanha • Casa Lumière",
    bio: "Fácil adaptação a diferentes direções de arte, com foco em campanhas visuais e editoriais."
  },
  {
    id: "mod-06",
    agenciaId: "ag-02",
    nome: "Sofia Lindqvist",
    especialidades: ["Editorial", "Beleza"],
    altura: "1,78 m",
    cidade: "Lisboa",
    imagem: "assets/imagens/sofia-lindqvist.jpg",
    placeholderTitulo: "Placeholder 06 — Sofia Lindqvist",
    placeholderNota: "Estética minimalista • Casa Lumière",
    bio: "Visual nórdico-editorial indicado para campanhas de beleza limpa e ensaios de moda."
  },

  // Agência 03: Studio Vértice (3 modelos)
  {
    id: "mod-07",
    agenciaId: "ag-03",
    nome: "Kaelen Brooks",
    especialidades: ["Passarela", "Conceitual"],
    altura: "1,88 m",
    cidade: "Nova York",
    imagem: "assets/imagens/kaelen-brooks.jpg",
    placeholderTitulo: "Placeholder 07 — Kaelen Brooks",
    placeholderNota: "Look conceitual • Studio Vértice",
    bio: "Postura arquitetônica e olhar intenso para desfiles, editoriais experimentais e vanguarda."
  },
  {
    id: "mod-08",
    agenciaId: "ag-03",
    nome: "Maya Takahashi",
    especialidades: ["Conceitual", "Editorial"],
    altura: "1,77 m",
    cidade: "São Paulo",
    imagem: "assets/imagens/maya-takahashi.jpg",
    placeholderTitulo: "Placeholder 08 — Maya Takahashi",
    placeholderNota: "Direção de arte • Studio Vértice",
    bio: "Versatilidade estética entre o minimalismo geométrico e produções editoriais dramáticas."
  },
  {
    id: "mod-09",
    agenciaId: "ag-03",
    nome: "Gabriel Rocha",
    especialidades: ["Passarela", "Editorial"],
    altura: "1,86 m",
    cidade: "São Paulo",
    imagem: "assets/imagens/gabriel-rocha.jpg",
    placeholderTitulo: "Placeholder 09 — Gabriel Rocha",
    placeholderNota: "Editorial urbano • Studio Vértice",
    bio: "Presença marcante em passarela e editoriais com iluminação contrastada."
  },

  // Agência 04: Núcleo Solis (3 modelos)
  {
    id: "mod-10",
    agenciaId: "ag-04",
    nome: "Beatriz Almeida",
    especialidades: ["Comercial", "Lifestyle"],
    altura: "1,74 m",
    cidade: "São Paulo",
    imagem: "assets/imagens/beatriz-almeida.jpg",
    placeholderTitulo: "Placeholder 10 — Beatriz Almeida",
    placeholderNota: "Editorial solar • Núcleo Solis",
    bio: "Comunicação leve e natural para marcas de lifestyle, viagens e campanhas comerciais."
  },
  {
    id: "mod-11",
    agenciaId: "ag-04",
    nome: "Tomás Ferreira",
    especialidades: ["Comercial", "Campanha"],
    altura: "1,84 m",
    cidade: "Lisboa",
    imagem: "assets/imagens/tomas-ferreira.jpg",
    placeholderTitulo: "Placeholder 11 — Tomás Ferreira",
    placeholderNota: "Campanha autoral • Núcleo Solis",
    bio: "Perfil acolhedor e elegante para campanhas comerciais de alto padrão e filmes de marca."
  },
  {
    id: "mod-12",
    agenciaId: "ag-04",
    nome: "Isadora Costa",
    especialidades: ["Lifestyle", "Editorial"],
    altura: "1,75 m",
    cidade: "Rio de Janeiro",
    imagem: "assets/imagens/isadora-costa.jpg",
    placeholderTitulo: "Placeholder 12 — Isadora Costa",
    placeholderNota: "Cena externa / editorial • Núcleo Solis",
    bio: "Transita com naturalidade entre cenas externas, campanhas sazonais e editoriais leves."
  }
];

function obterAgenciaPorId(agenciaId) {
  return AGENCIAS_OMNES_VIAE.find((ag) => String(ag.id) === String(agenciaId)) || null;
}

// Monta o quadro de placeholder de um modelo
function criarPlaceholderModelo(modelo, classeExtra = "") {
  return `
    <div class="placeholder-midia ${classeExtra}" aria-label="${modelo.placeholderTitulo}">
      <span>${modelo.placeholderTitulo}</span>
      <small>${modelo.placeholderNota}</small>
    </div>
  `;
}

// Se a foto não existir na pasta, troca a imagem quebrada pelo placeholder
function trocarPorPlaceholder(elementoImg, modeloId, classeExtra) {
  const modelo = MODELOS_OMNES_VIAE.find((m) => String(m.id) === String(modeloId));
  if (modelo) {
    elementoImg.outerHTML = criarPlaceholderModelo(modelo, classeExtra);
  }
}

function renderizarMidiaModelo(modelo, classeExtra = "") {
  if (modelo.imagem && modelo.imagem.trim() !== "") {
    return `<img src="${modelo.imagem}" alt="Retrato de ${modelo.nome}" class="${classeExtra}"
      onerror="trocarPorPlaceholder(this, '${modelo.id}', '${classeExtra}')" />`;
  }

  return criarPlaceholderModelo(modelo, classeExtra);
}
