export type WorkflowTab = "upload" | "compose" | "sent";

export interface MessageTemplate {
  id: string;
  label: string;
  content: string;
}

export interface SampleCsvFile {
  id: string;
  filename: string;
}
