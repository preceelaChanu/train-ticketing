import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TrainService {
  private baseUrl = environment.rapidApi.baseUrl;

  private headers = new HttpHeaders({
    'x-rapidapi-key': environment.rapidApi.apiKey,
    'x-rapidapi-host': environment.rapidApi.apiHost
  });

  constructor(private http: HttpClient) {}

  /**
   * Get train schedule - list of all stations the train passes through
   * @param trainNumber - Train number (e.g., '12951')
   */
  getTrainSchedule(trainNumber: string): Observable<any> {
    const url = `${this.baseUrl}/trainSchedule?trainNumber=${trainNumber}`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Get PNR status
   * @param pnr - 10-digit PNR number
   */
  getPnrStatus(pnr: string): Observable<any> {
    const url = `${this.baseUrl}/pnrStatus?pnr=${pnr}`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Get live station - trains arriving/departing from a station
   * @param stationCode - Station code (e.g., 'NDLS')
   * @param hours - Number of hours to look ahead (1-6)
   */
  getLiveStation(stationCode: string, hours: number = 2): Observable<any> {
    const url = `${this.baseUrl}/liveStation?stationCode=${stationCode}&hours=${hours}`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Get live train status - real-time train location and delays
   * @param trainNumber - Train number
   * @param startDay - Days from today (0 = today, 1 = yesterday, etc.)
   */
  getLiveTrainStatus(trainNumber: string, startDay: number = 0): Observable<any> {
    const url = `${this.baseUrl}/liveTrainStatus?trainNumber=${trainNumber}&startDay=${startDay}`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Get seat availability with fare
   * @param trainNumber - Train number
   * @param fromStation - Source station code
   * @param toStation - Destination station code
   * @param date - Date in YYYY-MM-DD format
   * @param classType - Class (SL, 3A, 2A, 1A, CC, etc.)
   * @param quota - Quota (GN, TQ, PT, etc.)
   */
  getSeatAvailability(
    trainNumber: string,
    fromStation: string,
    toStation: string,
    date: string,
    classType: string,
    quota: string = 'GN'
  ): Observable<any> {
    const url = `${this.baseUrl}/seatAvailability?trainNumber=${trainNumber}&fromStation=${fromStation}&toStation=${toStation}&date=${date}&class=${classType}&quota=${quota}`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Search trains between two stations - uses live station data
   * @param fromStation - Source station code
   * @param toStation - Destination station code  
   * @param date - Date (not used currently, for future compatibility)
   */
  searchTrains(fromStation: string, toStation: string, date: string): Observable<any> {
    const url = `${this.baseUrl}/liveStation?stationCode=${fromStation}&hours=6`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Get train name from train number
   * @param trainNumber - Train number
   */
  getTrainName(trainNumber: string): Observable<any> {
    const url = `${this.baseUrl}/trainName?trainNumber=${trainNumber}`;
    return this.http.get(url, { headers: this.headers });
  }

  /**
   * Get station details from station code
   * @param stationCode - Station code
   */
  getStationDetails(stationCode: string): Observable<any> {
    const url = `${this.baseUrl}/stationName?stationCode=${stationCode}`;
    return this.http.get(url, { headers: this.headers });
  }
}
