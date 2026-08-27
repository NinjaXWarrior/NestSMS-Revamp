/** One `.vcf` file after conversion — or the reason it could not be read. */
export interface ConversionResult {
  id: string;
  sourceName: string;
  csvName: string;
  csv: string;
  contactCount: number;
  /** Set when the file was rejected; `csv` is empty in that case. */
  error?: string;
}
