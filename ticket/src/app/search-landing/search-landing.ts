import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TrainService } from '../services/train.service';

@Component({
  selector: 'app-search-landing',
  imports: [CommonModule, RouterModule],
  templateUrl: './search-landing.html',
  styleUrl: './search-landing.css',
})
export class SearchLanding implements OnInit {
  fromStation = '';
  toStation = '';
  journeyDate = '';
  displayDate = '';

  trains: any[] = [];
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trainService: TrainService
  ) {}

  ngOnInit(): void {
    // Get query parameters from URL
    this.route.queryParams.subscribe(params => {
      this.fromStation = params['from'] || '';
      this.toStation = params['to'] || '';
      this.journeyDate = params['date'] || '';
      
      // Format date for display
      if (this.journeyDate) {
        const year = this.journeyDate.substring(0, 4);
        const month = this.journeyDate.substring(4, 6);
        const day = this.journeyDate.substring(6, 8);
        this.displayDate = `${day}/${month}/${year}`;
      }

      if (this.fromStation && this.toStation && this.journeyDate) {
        this.searchTrains();
      } else {
        this.error = 'Missing search parameters';
        this.loading = false;
      }
    });
  }

  searchTrains(): void {
    this.loading = true;
    this.error = '';

    this.trainService.searchTrains(this.fromStation, this.toStation, this.journeyDate)
      .subscribe({
        next: (response) => {
          if (response.success && response.data) {
            // Transform API response to match our display format
            this.trains = response.data.map((train: any) => ({
              trainNo: train.train_number || train.trainNumber,
              trainName: train.train_name || train.trainName || 'Unknown Train',
              fromStation: train.from_station_code || this.fromStation,
              toStation: train.to_station_code || this.toStation,
              departureTime: this.formatTime(train.scheduled_departure || train.std_min),
              arrivalTime: this.formatTime(train.scheduled_arrival || train.sta_min),
              duration: train.duration || 'N/A',
              runningDays: train.running_days || train.runningDays || '',
              platform: train.platform_number || ''
            }));
          } else {
            this.trains = [];
          }
          this.loading = false;
          if (this.trains.length === 0) {
            this.error = 'No trains found for this station. Try a different station code.';
          }
        },
        error: (err) => {
          this.error = err.error?.error?.source?.[0] || 'Failed to search trains. Please check the station code and try again.';
          this.loading = false;
          console.error(err);
        }
      });
  }

  formatTime(minutes: number | string): string {
    if (typeof minutes === 'string') return minutes;
    if (!minutes) return 'N/A';
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  }

  modifySearch(): void {
    this.router.navigate(['/search']);
  }

  selectTrain(train: any): void {
    // Navigate to booking page with train details
    this.router.navigate(['/booking'], {
      queryParams: {
        trainNo: train.trainNo,
        trainName: train.trainName,
        from: this.fromStation,
        to: this.toStation,
        date: this.journeyDate
      }
    });
  }
}
