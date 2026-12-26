// Constants that recur as symbols in the thermodynamics equations.
// Values are CODATA 2022, the same digits as lib/mcp/constants.ts.
import type { EquationSymbol } from "../types";

export const K_B: EquationSymbol = { key: "k_B", tex: "k_B", unit: "J/K", value: "1.380649 \\times 10^{-23}" };
export const R: EquationSymbol = { key: "R", tex: "R", unit: "J/(mol·K)", value: "8.314462618" };
export const N_A: EquationSymbol = { key: "N_A", tex: "N_A", unit: "1/mol", value: "6.02214076 \\times 10^{23}" };
export const H: EquationSymbol = { key: "h", tex: "h", unit: "J·s", value: "6.62607015 \\times 10^{-34}" };
