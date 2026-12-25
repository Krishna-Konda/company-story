export type FilingData = { company: string; filings: any[] };
export type Rec = { id: string; form: string; fy: string | null; date: string; revenue: number | null; profit: number | null; raw: any };
export type Input = { data: FilingData; name: string; from: string; to: string };
