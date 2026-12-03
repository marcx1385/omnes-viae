const SUPABASE_URL = "https://exudjmbbaaqdturrztwd.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_eq2gHhB3ehrEmqX5edrIvA_qOjGS8nL";

window.sb = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = window.sb;

function normalizarAgencias(agencias) {
  return agencias.map((agencia) => {
    const cidades = agencia.cidades || agencia.cidade || "";
    const especialidades =
      agencia.especialidades_destaque || agencia.especialidadeDestaque || "";

    return {
      ...agencia,
      id: String(agencia.id),
      cidade: Array.isArray(cidades) ? cidades.join(" / ") : cidades,
      especialidadeDestaque: Array.isArray(especialidades)
        ? especialidades.join(" · ")
        : especialidades,
      descricao: agencia.descricao || ""
    };
  });
}

function normalizarTalentos(talentos) {
  return talentos.map((talento, indice) => {
    const agenciaRelacionada = Array.isArray(talento.agencia)
      ? talento.agencia[0]
      : talento.agencia;
    const relacoesEspecialidades = Array.isArray(talento.talento_especialidade)
      ? talento.talento_especialidade
      : [];
    const especialidades = relacoesEspecialidades
      .flatMap((relacao) => {
        const especialidade = relacao.especialidade;
        return Array.isArray(especialidade)
          ? especialidade
          : especialidade
            ? [especialidade]
            : [];
      })
      .map((especialidade) => especialidade.nome)
      .filter(Boolean);
    const alturaCm =
      talento.altura_cm === null || talento.altura_cm === undefined
        ? null
        : Number(talento.altura_cm);
    const agenciaId = agenciaRelacionada?.id ?? talento.agencia_id;
    const numero = String(talento.ordem ?? indice + 1).padStart(2, "0");

    return {
      ...talento,
      id: String(talento.id),
      agenciaId: agenciaId === null || agenciaId === undefined ? "" : String(agenciaId),
      agenciaNome: agenciaRelacionada?.nome || "",
      agenciaCidade: agenciaRelacionada?.cidades || "",
      especialidades,
      altura: alturaCm !== null && Number.isFinite(alturaCm)
        ? `${(alturaCm / 100).toFixed(2).replace(".", ",")} m`
        : "",
      cidade: Array.isArray(talento.cidades || talento.cidade)
        ? (talento.cidades || talento.cidade).join(" / ")
        : talento.cidades || talento.cidade || "",
      imagem:
        talento.imagem ||
        talento.imagem_url ||
        talento.foto_url ||
        talento.foto ||
        "",
      bio: talento.bio || talento.biografia || talento.descricao || "",
      placeholderTitulo: `Placeholder ${numero} — ${talento.nome}`,
      placeholderNota:
        talento.placeholder_nota ||
        `${especialidades.join(" · ")}${agenciaRelacionada?.nome ? ` • ${agenciaRelacionada.nome}` : ""}`
    };
  });
}

window.carregarDadosSupabase = async function () {
  const [resultadoAgencias, resultadoTalentos] = await Promise.all([
    window.sb.from("agencia").select("*").order("ordem", { ascending: true }),
    window.sb
      .from("talento")
      .select("*, agencia(id, nome), talento_especialidade(especialidade(nome))")
      .order("ordem", { ascending: true })
  ]);

  if (resultadoAgencias.error) throw resultadoAgencias.error;
  if (resultadoTalentos.error) throw resultadoTalentos.error;

  return {
    agencias: normalizarAgencias(resultadoAgencias.data || []),
    modelos: normalizarTalentos(resultadoTalentos.data || [])
  };
};

window.buscarTalentoSupabase = async function (id) {
  const { data, error } = await window.sb
    .from("talento")
    .select("*, agencia(id, nome, cidades), talento_especialidade(especialidade(nome))")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? normalizarTalentos([data])[0] : null;
};
