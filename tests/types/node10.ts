// Legacy `moduleResolution: node10`, which ignores `exports` and falls back
// to package.json's top-level `types`.
import * as excelts from "@ramot-systems-inc/excelts";
import { Workbook } from "@ramot-systems-inc/excelts";

export const workbook: excelts.Workbook = new Workbook();
export const type: excelts.ValueType = excelts.ValueType.Null;
