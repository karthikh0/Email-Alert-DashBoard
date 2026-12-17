import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AlertModel } from "../models/alert-model";

@Injectable({ providedIn: 'root' })

export class AlertService {
    constructor(private http: HttpClient) { }

    alertsData = [
        {
            "processingPriority": 4,
            "subject": "Only 5% RAM available on ICSWEBREP04",
            "body": "\r\n\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n",
            "date": "2025-12-09 15:51"
        },
        {
            "processingPriority": 2,
            "subject": "High CPU detected on ICS-SQL01-N1_Local",
            "body": "\r\n\r\nHigh CPU detected on ICS-SQL01-N1_Local\r\n\r\n\r\n",
            "date": "2025-12-09 15:52"
        },
        {
            "processingPriority": 4,
            "subject": "Database Login Failure - Last 10 min (ICSSQLCLUST02)",
            "body": "\r\nWARNING: External email, please be mindful before clicking pen the explicitly specified database",
            "date": "2025-12-09 15:53"
        },
        {
            "processingPriority": 4,
            "subject": "[PROD] Boomi Process Error - [AtomQueue] SalesOrders_ESG [JDEdwards]",
            "body": "\r\nThe following error has occurred during the execution of Boomi process. The details are as follows",
            "date": "2025-12-09 16:07"
        },
        {
            "processingPriority": 4,
            "subject": "Your Daily Digest from Datadog",
            "body": "WARNING: External email, please be mindful before clicking or replying",
            "date": "2025-12-09 16:07"
        },
        {
            "processingPriority": 4,
            "subject": "Fw: [PROD] Boomi Process Error - [OBN] Receive OBN PO Transactions [DataHub]",
            "body": "\r\nThe following error has occurred during the execution of Boomi process",
            "date": "2025-12-09 17:21"
        },
        {
            "processingPriority": 1,
            "subject": "[EXT] SQL Service stopped on ICS-SQL02-N1_Local",
            "body": "SQL Service stopped on ICS-SQL02-N1_Local\r\n\r\n\r\n",
            "date": "2025-12-10 14:27"
        },
        {
            "processingPriority": 1,
            "subject": "[EXT] SQL Service stopped on ICS-SQL04-N1",
            "body": "\r\n\r\nSQL Service stopped on ICS-SQL04-N1\r\n\r\n\r\n",
            "date": "2025-12-10 14:27"
        },
        {
            "processingPriority": 1,
            "subject": "[EXT] SQL Service stopped on ICS-SQL04-N1",
            "body": "\r\nSQL Service stopped on ICS-SQL04-N1\r\n\r\n\r\n",
            "date": "2025-12-10 14:28"
        },
        {
            "processingPriority": 2,
            "subject": "High CPU detected on ICS-SQL01-N1_Local",
            "body": "\r\n\r\n\r\nHigh CPU detected on ICS-SQL01-N1_Local\r\n\r\n\r\n",
            "date": "2025-12-10 14:29"
        },
        {
            "processingPriority": 2,
            "subject": "High CPU detected on ICS-SQL02-N1_Local",
            "body": "\r\n\r\nHigh CPU detected on ICS-SQL02-N1_Local\r\n\r\n\r\n",
            "date": "2025-12-10 14:29"
        },
        {
            "processingPriority": 4,
            "subject": "Only 5% RAM available on ICSWEBREP04",
            "body": "\r\nOnly 5% RAM available on ICSWEBREP04\r\n\r\n\r\n",
            "date": "2025-12-10 14:30"
        },
        {
            "processingPriority": 4,
            "subject": "[EXT] Only 2% RAM available on ICSWEBREP04",
            "body": "\r\n\r\nOnly 2% RAM available on ICSWEBREP04\r\n\r\n\r\n",
            "date": "2025-12-10 14:30"
        }
    ]

    getAlerts(): Observable<AlertModel[]> {
        return this.http.get<AlertModel[]>('api url');
    }
}