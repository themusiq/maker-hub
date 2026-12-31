export type PreviewScaleMode = "fit" | "50" | "100";

export interface Card01Data {
  badge: string;
  title: string;
  subtitle: string;
  leftTitle: string;
  leftItems: string;
  rightTitle: string;
  rightItems: string;
  footer: string;
}

export interface StepItem {
  label: string;
  title: string;
  description: string;
}

export interface NoteListItem {
  number: string;
  title: string;
  description: string;
}

export interface Card02Data {
  metaLeft: string;
  metaRight: string;
  title: string;
  subtitle: string;
  steps: [StepItem, StepItem, StepItem];
  notes: [NoteListItem, NoteListItem, NoteListItem];
  footer: string;
}
