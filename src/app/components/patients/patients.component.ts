// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// // import { ApiService } from '../../services/api.service';

// // @Component({
// //   selector: 'app-patients',
// //   standalone: true,
// //   imports: [CommonModule, ReactiveFormsModule],
// //   templateUrl: './patients.component.html',
// //   styleUrls: ['./patients.component.css']
// // })
// // export class PatientsComponent implements OnInit {
// //   patientForm!: FormGroup;
// //   patients: any[] = [];
// //   searchKeyword: string = '';
// //   successMessage: string = '';

// //   constructor(private fb: FormBuilder, private apiService: ApiService) {
// //     this.patientForm = this.fb.group({
// //       name: ['', Validators.required],
// //       gender: ['', Validators.required],
// //       age: ['', Validators.required],
// //       phone: ['', Validators.required]
// //     });
// //   }

// //   ngOnInit(): void {
// //     this.loadPatients();
// //   }

// //   loadPatients(): void {
// //     this.apiService.getPatients().subscribe(
// //       (data) => {
// //         this.patients = data;
// //       },
// //       (error) => {
// //         console.error('Error loading patients', error);
// //       }
// //     );
// //   }

// //   addPatient(): void {
// //     if (this.patientForm.valid) {
// //       this.apiService.addPatient(this.patientForm.value).subscribe(
// //         (response) => {
// //           this.successMessage = 'Patient added successfully!';
// //           this.patientForm.reset();
// //           this.loadPatients();
// //           setTimeout(() => this.successMessage = '', 3000);
// //         },
// //         (error) => {
// //           console.error('Error adding patient', error);
// //         }
// //       );
// //     }
// //   }

// //   searchPatients(): void {
// //     if (this.searchKeyword.trim()) {
// //       this.apiService.searchPatients(this.searchKeyword).subscribe(
// //         (data) => {
// //           this.patients = data;
// //         },
// //         (error) => {
// //           console.error('Error searching patients', error);
// //         }
// //       );
// //     } else {
// //       this.loadPatients();
// //     }
// //   }
// // }





// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { FormsModule } from '@angular/forms';
// import { ApiService } from '../../services/api.service';

// @Component({
//   selector: 'app-patients',
//   standalone: true,
//   imports: [CommonModule, ReactiveFormsModule, FormsModule],
//   templateUrl: './patients.component.html',
//   styleUrls: ['./patients.component.css']
// })
// export class PatientsComponent implements OnInit {

//   patientForm!: FormGroup;
//   patients: any[] = [];
//   searchKeyword: string = '';
//   successMessage: string = '';

//   constructor(private fb: FormBuilder, private apiService: ApiService) {
//     this.patientForm = this.fb.group({
//       name: ['', Validators.required],
//       gender: ['', Validators.required],
//       age: ['', Validators.required],
//       phone: ['', Validators.required]
//     });
//   }

//   ngOnInit(): void {
//     this.loadPatients();
//   }

//   loadPatients(): void {
//     this.apiService.getPatients().subscribe({
//       next: (data: any) => {
//         this.patients = data;
//       },
//       error: (error) => {
//         console.error('Error loading patients', error);
//       }
//     });
//   }

//   addPatient(): void {
//     if (this.patientForm.valid) {
//       this.apiService.addPatient(this.patientForm.value).subscribe({
//         next: () => {
//           this.successMessage = 'Patient added successfully!';
//           this.patientForm.reset();
//           this.loadPatients();
//           setTimeout(() => this.successMessage = '', 3000);
//         },
//         error: (error) => {
//           console.error('Error adding patient', error);
//         }
//       });
//     }
//   }

 
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.css']
})
export class PatientsComponent implements OnInit {

  patientForm!: FormGroup;
  patients: any[] = [];
  filteredPatients: any[] = [];   // ⭐ important
  searchKeyword: string = '';
  successMessage: string = '';

  constructor(private fb: FormBuilder, private apiService: ApiService) {
    this.patientForm = this.fb.group({
      name: ['', Validators.required],
      gender: ['', Validators.required],
      age: ['', Validators.required],
      phone: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.apiService.getPatients().subscribe({
      next: (data: any) => {
        this.patients = data;
        this.filteredPatients = data;   // ⭐ copy to filtered list
      },
      error: (error) => {
        console.error('Error loading patients', error);
      }
    });
  }

  addPatient(): void {
    if (this.patientForm.valid) {
      this.apiService.addPatient(this.patientForm.value).subscribe({
        next: () => {
          this.successMessage = 'Patient added successfully!';
          this.patientForm.reset();
          this.loadPatients();
          setTimeout(() => this.successMessage = '', 3000);
        },
        error: (error) => {
          console.error('Error adding patient', error);
        }
      });
    }
  }

  // ⭐ FRONTEND SEARCH (no backend needed)
  searchPatients(): void {
    if (!this.searchKeyword) {
      this.filteredPatients = this.patients;
      return;
    }

    const keyword = this.searchKeyword.toLowerCase();

    this.filteredPatients = this.patients.filter((p: any) =>
      p.name.toLowerCase().includes(keyword) ||
      p.phone.toLowerCase().includes(keyword)
    );
  }
}
