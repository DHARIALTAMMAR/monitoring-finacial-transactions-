import type { Dictionary } from "./dictionary";
import { budgetOf, sumAmounts, type Budget } from "./budget";
import { today } from "./dates";
import { showBlob } from "./files";
import { findHijri } from "./hijri";
import { EMPLOYEES } from "./seed";
import { missingDocuments } from "./transactions";
import type { Course, Lang, Provider, Transaction } from "./types";

interface Report {
  t: Dictionary;
  lang: Lang;
  courses: Course[];
  providers: Provider[];
  claims: Transaction[];
  hijriText: (day: number, month: string, year: number) => string;
  hijriBackup: (iso: string) => string;
}

const text = (value: string) => ({ type: String, value });
const count = (value: number) => ({ type: Number, value });
const money = (value: number) => ({ type: Number, value, format: "#,##0.000" });
const date = (iso: string) => ({ type: Date, value: new Date(iso), format: "yyyy-mm-dd" });
type Cell = ReturnType<typeof text> | ReturnType<typeof count> | ReturnType<typeof date>;

const bold = (cells: Cell[]) => cells.map((cell) => ({ ...cell, fontWeight: "bold" as const }));
const head = (labels: string[]) => labels.map((label) => ({
  ...text(label), fontWeight: "bold" as const, backgroundColor: "#12374f", textColor: "#ffffff", wrap: true,
}));
const widths = (...sizes: number[]) => sizes.map((width) => ({ width }));

/** Builds a workbook with a summary, the courses and the claims, and downloads it. */
export async function exportExcel({ t, lang, courses, providers, claims, hijriText, hijriBackup }: Report) {
  const { default: writeExcelFile } = await import("write-excel-file/browser");

  async function hijri(iso: string) {
    const found = await findHijri(iso);
    return text(found ? hijriText(found.day, found.month[lang], found.year) : hijriBackup(iso));
  }
  const providerName = (id?: string) => text(providers.find((p) => p.id === id)?.name[lang] ?? "—");
  const amounts = (b: Budget) => [money(b.approved), money(b.spent), money(b.pending), money(b.remaining)];
  const amountLabels = [t.budget.approved, t.budget.spent, t.budget.pending, t.budget.remaining];
  const total = budgetOf(courses, claims);

  const summary = [
    bold([text(t.report.title)]),
    [text(`${t.administration} - ${t.department}`)],
    [text(t.report.date), await hijri(today()), date(today())],
    [text(t.demoNote)],
    [],
    head([t.report.summary, t.field.amount]),
    ...amounts(total).map((cell, i) => [text(amountLabels[i]), cell]),
    [text(t.course.title), count(courses.length)],
    [text(t.list.title), count(claims.length)],
    [],
    head([t.field.provider, ...amountLabels]),
    ...providers
      .map((p) => ({ p, own: courses.filter((c) => c.providerId === p.id) }))
      .filter(({ own }) => own.length > 0)
      .map(({ p, own }) => [text(p.name[lang]), ...amounts(budgetOf(own, claims))]),
  ];

  const courseRows = await Promise.all(courses.map(async (c) => [
    text(c.id), text(c.title[lang]), providerName(c.providerId),
    await hijri(c.startDate), date(c.startDate), date(c.endDate),
    count(c.trainees), money(c.cost), ...amounts(budgetOf([c], claims)),
  ]));

  const claimRows = await Promise.all(claims.map(async (tx) => {
    const course = courses.find((c) => c.id === tx.courseId);
    return [
      text(tx.id), text(tx.title[lang]), text(course?.title[lang] ?? "—"), providerName(course?.providerId), text(t.type[tx.type]),
      money(tx.amount), text(t.status[tx.status]), text(EMPLOYEES.find((e) => e.id === tx.employeeId)?.name[lang] ?? "—"),
      await hijri(tx.receivedDate), date(tx.receivedDate), await hijri(tx.dueDate), date(tx.dueDate),
      text(missingDocuments(tx).map((kind) => t.docs.kind[kind]).join(lang === "ar" ? "، " : ", ")),
    ];
  }));

  const blank = (n: number) => Array.from({ length: n }, () => text(""));
  const both = (label: string) => [`${label} (${t.report.hijri})`, label];
  const common = { rightToLeft: lang === "ar", orientation: "landscape" as const };
  const blob = await writeExcelFile([
    { ...common, sheet: t.report.summary, data: summary, columns: widths(38, 24, 18, 18, 18) },
    {
      ...common, sheet: t.nav.courses, stickyRowsCount: 1, columns: widths(12, 30, 28, 24, 14, 14, 12, 16, 16, 16, 16, 16),
      data: [
        head([t.field.id, t.course.name, t.field.provider, ...both(t.course.start), t.course.end, t.course.trainees, t.course.cost, ...amountLabels]),
        ...courseRows,
        bold([text(t.report.total), ...blank(5), count(courses.reduce((n, c) => n + c.trainees, 0)), money(courses.reduce((n, c) => n + c.cost, 0)), ...amounts(total)]),
      ],
    },
    {
      ...common, sheet: t.nav.transactions, stickyRowsCount: 1, columns: widths(12, 38, 26, 28, 20, 16, 20, 20, 24, 14, 24, 14, 34),
      data: [
        head([t.field.id, t.field.title, t.field.course, t.field.provider, t.field.type, t.field.amount, t.field.status, t.field.employee,
          ...both(t.field.receivedDate), ...both(t.field.dueDate), t.alerts.missing]),
        ...claimRows,
        bold([text(t.report.total), ...blank(4), money(sumAmounts(claims)), ...blank(7)]),
      ],
    },
  ]).toBlob();
  showBlob(blob, `${t.report.fileName}-${today()}.xlsx`);
}
