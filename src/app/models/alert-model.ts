export interface AlertModel {
    processingPriority: number;
    subject: string;
    body: string;
    date: Date;
    severity?: string
}