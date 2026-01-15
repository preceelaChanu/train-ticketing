import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Station {
  code: string;
  name: string;
}

@Component({
  selector: 'app-homepage',
  imports: [RouterModule, FormsModule, CommonModule],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {
  fromStation = '';
  toStation = '';
  journeyDate = '';
  passengers = '1';
  error = '';

  // Autocomplete state
  filteredFromStations: Station[] = [];
  filteredToStations: Station[] = [];
  showFromDropdown = false;
  showToDropdown = false;

  // List of popular Indian railway stations
  stations: Station[] = [
    { code: 'NDLS', name: 'New Delhi' },
    { code: 'BCT', name: 'Mumbai Central' },
    { code: 'CSMT', name: 'Mumbai CST' },
    { code: 'HWH', name: 'Howrah Junction' },
    { code: 'MAS', name: 'Chennai Central' },
    { code: 'SBC', name: 'Bengaluru City Junction' },
    { code: 'BZA', name: 'Vijayawada Junction' },
    { code: 'SC', name: 'Secunderabad Junction' },
    { code: 'JP', name: 'Jaipur Junction' },
    { code: 'ADI', name: 'Ahmedabad Junction' },
    { code: 'LKO', name: 'Lucknow Charbagh' },
    { code: 'PNBE', name: 'Patna Junction' },
    { code: 'CNB', name: 'Kanpur Central' },
    { code: 'AGC', name: 'Agra Cantt' },
    { code: 'BPL', name: 'Bhopal Junction' },
    { code: 'NGP', name: 'Nagpur Junction' },
    { code: 'PUNE', name: 'Pune Junction' },
    { code: 'GWL', name: 'Gwalior Junction' },
    { code: 'JHS', name: 'Jhansi Junction' },
    { code: 'KGP', name: 'Kharagpur Junction' },
    { code: 'BSB', name: 'Varanasi Junction' },
    { code: 'CDG', name: 'Chandigarh Junction' },
    { code: 'DDN', name: 'Dehradun' },
    { code: 'JAT', name: 'Jammu Tawi' },
    { code: 'ASR', name: 'Amritsar Junction' },
    { code: 'UDZ', name: 'Udaipur City' },
    { code: 'KOTA', name: 'Kota Junction' },
    { code: 'AII', name: 'Ajmer Junction' },
    { code: 'JU', name: 'Jodhpur Junction' },
    { code: 'BKN', name: 'Bikaner Junction' },
    { code: 'GKP', name: 'Gorakhpur Junction' },
    { code: 'RNC', name: 'Ranchi Junction' },
    { code: 'TVC', name: 'Thiruvananthapuram Central' },
    { code: 'ERS', name: 'Ernakulam Junction' },
    { code: 'CBE', name: 'Coimbatore Junction' },
    { code: 'MDU', name: 'Madurai Junction' },
    { code: 'VSKP', name: 'Visakhapatnam Junction' },
    { code: 'BBS', name: 'Bhubaneswar' },
    { code: 'PURI', name: 'Puri' },
    { code: 'NJP', name: 'New Jalpaiguri' },
    { code: 'GHY', name: 'Guwahati' },
    { code: 'DBRG', name: 'Dibrugarh' },
    { code: 'RJT', name: 'Rajkot Junction' },
    { code: 'BRC', name: 'Vadodara Junction' },
    { code: 'ST', name: 'Surat' },
    { code: 'RTM', name: 'Ratlam Junction' },
    { code: 'INDB', name: 'Indore Junction' },
    { code: 'JBP', name: 'Jabalpur Junction' },
    { code: 'R', name: 'Raipur Junction' },
    { code: 'G', name: 'Gondia Junction' }
  ];

  constructor(private router: Router) {}

  onFromStationInput(): void {
    const query = this.fromStation.toLowerCase().trim();
    if (query.length > 0) {
      this.filteredFromStations = this.stations.filter(station =>
        station.name.toLowerCase().includes(query) ||
        station.code.toLowerCase().includes(query)
      ).slice(0, 8);
      this.showFromDropdown = this.filteredFromStations.length > 0;
    } else {
      this.filteredFromStations = [];
      this.showFromDropdown = false;
    }
  }

  onToStationInput(): void {
    const query = this.toStation.toLowerCase().trim();
    if (query.length > 0) {
      this.filteredToStations = this.stations.filter(station =>
        station.name.toLowerCase().includes(query) ||
        station.code.toLowerCase().includes(query)
      ).slice(0, 8);
      this.showToDropdown = this.filteredToStations.length > 0;
    } else {
      this.filteredToStations = [];
      this.showToDropdown = false;
    }
  }

  selectFromStation(station: Station): void {
    this.fromStation = `${station.code} (${station.name})`;
    this.showFromDropdown = false;
    this.filteredFromStations = [];
  }

  selectToStation(station: Station): void {
    this.toStation = `${station.code} (${station.name})`;
    this.showToDropdown = false;
    this.filteredToStations = [];
  }

  hideFromDropdown(): void {
    setTimeout(() => this.showFromDropdown = false, 200);
  }

  hideToDropdown(): void {
    setTimeout(() => this.showToDropdown = false, 200);
  }

  findTrains(): void {
    // Validate inputs
    if (!this.fromStation.trim()) {
      this.error = 'Please enter departure station';
      return;
    }
    if (!this.toStation.trim()) {
      this.error = 'Please enter arrival station';
      return;
    }
    if (!this.journeyDate) {
      this.error = 'Please select a date';
      return;
    }

    // Clear error and navigate
    this.error = '';
    const formattedDate = this.journeyDate.replace(/-/g, '');

    this.router.navigate(['/search-results'], {
      queryParams: {
        from: this.fromStation.toUpperCase().trim(),
        to: this.toStation.toUpperCase().trim(),
        date: formattedDate,
        passengers: this.passengers
      }
    });
  }
}
