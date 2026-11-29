// CommonJS consumer under `module: nodenext`: resolves the `require`
// condition, dist/index.d.cts.
import excelts = require("@ramot-systems-inc/excelts");
import { Workbook, type Worksheet } from "@ramot-systems-inc/excelts";

const workbook: excelts.Workbook = new excelts.Workbook();
const sheet: Worksheet = new Workbook().addWorksheet("s");
const reader: excelts.stream.xlsx.WorkbookReader = new excelts.stream.xlsx.WorkbookReader("in.xlsx", {});
const kind: excelts.ValueType = excelts.ValueType.Merge;

// @ts-expect-error -- not part of excelts's API; proves types are not `any`.
workbook.notAMethod();

export = { kind, reader, sheet };
