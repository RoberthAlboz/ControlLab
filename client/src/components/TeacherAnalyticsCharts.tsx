type ActivityType = "aula" | "laboratorio" | "avaliacao";
type ChartView = "bars" | "pie";
type ChartRow = { label: string; detail: string; count: number; color: string };
type TeacherAnalyticsChartsProps = {
  students: Array<{ averageProgress: number }>;
  activities: Array<{ activityType: ActivityType }>;
  /** Cada aba mostra só o gráfico do seu assunto. */
  focus: "progress" | "agenda";
};

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

function DistributionChartCard({
  title,
  description,
  insight,
  totalLabel,
  totalBadge,
  rows,
  initialView,
  tableCaption,
}: {
  title: string;
  description: string;
  /** Frase com a conclusão do gráfico, mostrada acima dele. */
  insight: string;
  totalLabel: string;
  totalBadge: string;
  rows: ChartRow[];
  initialView: ChartView;
  tableCaption: string;
}) {
  // Cada gráfico tem a forma que melhor lê seus dados; trocar de forma só somava botões.
  const view = initialView;
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const maxCount = Math.max(1, ...rows.map(row => row.count));
  const pieRows = rows.filter(row => row.count > 0);
  const circumference = 2 * Math.PI * 75;
  let segmentOffset = 0;
  const donutSegments = pieRows.map(row => {
    const length = (row.count / total) * circumference;
    const offset = segmentOffset;
    segmentOffset += length;
    return { row, length, offset };
  });

  // O sr-only fica no invólucro: `overflow` não se aplica a tabelas, que
  // cresceriam até o conteúdo e criariam rolagem horizontal no celular.
  const accessibleTable = (
    <div className="sr-only">
      <table>
        <caption>{tableCaption}</caption>
        <thead>
          <tr>
            <th scope="col">Categoria</th>
            <th scope="col">Detalhe</th>
            <th scope="col">Quantidade</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.label}>
              <td>{row.label}</td>
              <td>{row.detail}</td>
              <td>{row.count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <article className="teacher-chart-card">
      <div className="teacher-chart-heading">
        <div>
          <strong>{title}</strong>
          <span>{description}</span>
        </div>
        <span className="teacher-chart-badge">{totalBadge}</span>
      </div>
      <p className="teacher-chart-insight">{insight}</p>

      {view === "bars" ? (
        <div
          className="teacher-chart-stage"
          role="img"
          aria-label={`${title}: ${rows.map(row => `${row.label}, ${row.count}`).join("; ")}`}
        >
          <svg
            className="teacher-chart-bars"
            viewBox="0 0 640 188"
            aria-hidden="true"
          >
            {rows.map((row, index) => {
              const y = 12 + index * 59;
              const width = (row.count / maxCount) * 484;
              return (
                <g key={row.label} className="teacher-chart-bar">
                  <title>{`${row.label}: ${row.detail}; ${row.count}`}</title>
                  <text className="teacher-chart-label" x="2" y={y + 13}>
                    {row.label}
                  </text>
                  <rect
                    x="112"
                    y={y}
                    width={width}
                    height="18"
                    rx="4"
                    fill={row.color}
                  />
                  <text
                    className="teacher-chart-value"
                    x={Math.min(112 + width + 8, 622)}
                    y={y + 13}
                  >
                    {row.count}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="teacher-chart-pie-layout">
          <div
            className="teacher-chart-pie-visual"
            role="img"
            aria-label={`${title}: ${rows.map(row => `${row.label}, ${row.count}`).join("; ")}`}
          >
            <svg
              className="teacher-chart-donut"
              viewBox="0 0 220 220"
              aria-hidden="true"
            >
              <g transform="rotate(-90 110 110)">
                {total === 0 ? (
                  <circle
                    cx="110"
                    cy="110"
                    r="75"
                    fill="none"
                    stroke="var(--theme-border)"
                    strokeWidth="24"
                  />
                ) : (
                  donutSegments.map(({ row, length, offset }) => (
                    <circle
                      key={row.label}
                      className="teacher-chart-donut-segment"
                      cx="110"
                      cy="110"
                      r="75"
                      fill="none"
                      stroke={row.color}
                      strokeWidth="24"
                      strokeDasharray={`${length} ${circumference}`}
                      strokeDashoffset={-offset}
                    >
                      <title>{`${row.label}: ${row.detail}; ${row.count}`}</title>
                    </circle>
                  ))
                )}
              </g>
            </svg>
            <div className="teacher-chart-pie-center" aria-hidden="true">
              <strong>{total.toLocaleString("pt-BR")}</strong>
              <span>{totalLabel}</span>
            </div>
          </div>
          <ul
            className="teacher-chart-legend"
            aria-label={`Legenda de ${title}`}
          >
            {rows.map(row => {
              const percentage = total
                ? Math.round((row.count / total) * 100)
                : 0;
              return (
                <li key={row.label}>
                  <span
                    className="teacher-chart-legend-dot"
                    style={{ backgroundColor: row.color }}
                  />
                  <span className="teacher-chart-legend-copy">
                    <b>{row.label}</b>
                    <small>{row.detail}</small>
                  </span>
                  <span className="teacher-chart-legend-value">
                    <b>{row.count}</b>
                    <small>{percentage}%</small>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
      {accessibleTable}
    </article>
  );
}

export default function TeacherAnalyticsCharts({
  students,
  activities,
  focus,
}: TeacherAnalyticsChartsProps) {
  const notStarted = students.filter(
    student => student.averageProgress === 0
  ).length;
  const inProgress = students.filter(
    student => student.averageProgress > 0 && student.averageProgress < 100
  ).length;
  const completed = students.filter(
    student => student.averageProgress >= 100
  ).length;
  const classes = activities.filter(
    activity => activity.activityType === "aula"
  ).length;
  const labs = activities.filter(
    activity => activity.activityType === "laboratorio"
  ).length;
  const exams = activities.filter(
    activity => activity.activityType === "avaliacao"
  ).length;

  const progressGroups: ChartRow[] = [
    // Estados em ordem: rampa de um só tom, do mais fraco ao mais forte.
    {
      label: "Não iniciado",
      detail: "0% de progresso",
      count: notStarted,
      color: "var(--chart-ord-1)",
    },
    {
      label: "Em andamento",
      detail: "1–99% de progresso",
      count: inProgress,
      color: "var(--chart-ord-2)",
    },
    {
      label: "Concluído",
      detail: "100% de progresso",
      count: completed,
      color: "var(--chart-ord-3)",
    },
  ];
  const activityGroups: ChartRow[] = [
    {
      label: "Aulas",
      detail: "Conteúdo",
      count: classes,
      color: "var(--chart-cat-1)",
    },
    {
      label: "Laboratórios",
      detail: "Prática",
      count: labs,
      color: "var(--chart-cat-2)",
    },
    {
      label: "Avaliações",
      detail: "Verificação",
      count: exams,
      color: "var(--chart-cat-3)",
    },
  ];

  const progressInsight = !students.length
    ? "Nenhum aluno cadastrado na turma ainda."
    : completed === students.length
      ? "Toda a turma concluiu os módulos acompanhados."
      : notStarted
        ? `${plural(notStarted, "aluno ainda não começou", "alunos ainda não começaram")}: vale um primeiro contato.`
        : `${plural(inProgress, "aluno está", "alunos estão")} no meio do caminho.`;
  const agendaInsight = !activities.length
    ? "A agenda está vazia: planeje a próxima aula abaixo."
    : exams === 0
      ? "Nenhuma avaliação na agenda ainda."
      : `${plural(exams, "avaliação planejada", "avaliações planejadas")} entre ${plural(activities.length, "atividade", "atividades")}.`;

  return (
    <section
      className="teacher-analytics is-single"
      aria-label={
        focus === "progress" ? "Panorama da turma" : "Panorama da agenda"
      }
    >
      <div className="teacher-chart-grid">
        {focus === "progress" ? (
          <DistributionChartCard
            title="Progresso dos alunos"
            description="Distribuição por estado atual"
            insight={progressInsight}
            totalLabel="alunos"
            totalBadge={`${students.length} aluno${students.length === 1 ? "" : "s"}`}
            rows={progressGroups}
            initialView="bars"
            tableCaption="Tabela de distribuição do progresso dos alunos"
          />
        ) : (
          <DistributionChartCard
            title="Agenda planejada"
            description="Atividades por finalidade"
            insight={agendaInsight}
            totalLabel="atividades"
            totalBadge={`${activities.length} atividade${activities.length === 1 ? "" : "s"}`}
            rows={activityGroups}
            initialView="pie"
            tableCaption="Tabela de atividades planejadas por finalidade"
          />
        )}
      </div>
    </section>
  );
}
