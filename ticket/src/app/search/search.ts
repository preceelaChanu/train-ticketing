import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TrainService } from '../services/train.service';

@Component({
  selector: 'app-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  fromStation = '';
  toStation = '';
  journeyDate = '';
  trainNo = '';
  pnrNumber = '';

  trains: any[] = [];
  trainSchedule: any = null;
  pnrStatus: any = null;
  loading = false;
  error = '';
  activeTab = 'search'; // 'search', 'pnr', 'schedule'

  constructor(
    private trainService: TrainService,
    private router: Router
  ) {}

  searchTrains(): void {
    if (!this.fromStation || !this.toStation || !this.journeyDate) {
      this.error = 'Please fill all required fields';
      return;
    }

    // Convert date to YYYYMMDD format
    const formattedDate = this.journeyDate.replace(/-/g, '');

    // Navigate to search results page with query params
    this.router.navigate(['/search-results'], {
      queryParams: {
        from: this.fromStation.toUpperCase(),
        to: this.toStation.toUpperCase(),
        date: formattedDate
      }
    });
  }

  checkPnrStatus(): void {
    if (!this.pnrNumber || this.pnrNumber.length !== 10) {
      this.error = 'Please enter a valid 10-digit PNR number';
      return;
    }

    this.loading = true;
    this.error = '';
    this.pnrStatus = null;

    this.trainService.getPnrStatus(this.pnrNumber)
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.pnrStatus = response.data;
          } else {
            this.error = response.error || 'PNR not found or expired.';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error?.error || 'Failed to fetch PNR status. Please try again.';
          this.loading = false;
          console.error(err);
        }
      });
  }

  getTrainSchedule(): void {
    if (!this.trainNo) {
      this.error = 'Please enter a train number';
      return;
    }

    this.loading = true;
    this.error = '';
    this.trainSchedule = null;

    this.trainService.getTrainSchedule(this.trainNo)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            // Transform API data for display
            this.trainSchedule = {
              trainNo: this.trainNo,
              trainName: response.data[0]?.train_name || 'Train ' + this.trainNo,
              stations: response.data.map((stop: any) => ({
                stationName: stop.station_name,
                stationCode: stop.station_code,
                arrivalTime: this.formatTime(stop.sta_min),
                departureTime: this.formatTime(stop.std_min),
                day: stop.day,
                distance: stop.distance || '-',
                platform: stop.platform_number || '-'
              }))
            };
          } else {
            this.error = 'Train schedule not found.';
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to fetch train schedule. Please try again.';
          this.loading = false;
          console.error(err);
        }
      });
  }

  formatTime(minutes: number): string {
    if (!minutes && minutes !== 0) return '-';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
    this.error = '';
  }
}
