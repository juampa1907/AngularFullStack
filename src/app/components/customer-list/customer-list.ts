import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Customer } from '../../customer';
import { CustomerService } from '../../service/customer-service';
import { CommonModule} from '@angular/common';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-customer-list',
  imports: [CommonModule, MatTableModule, RouterLink],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList implements OnInit{

  customers : Customer[] = [];
   displayedColumns: string[] = ['id', 'firstName', 'lastName', 'email'];

  constructor(private CustomerService: CustomerService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listCustomers();
  }

  listCustomers() : void {
    this.CustomerService.getCustomerList().subscribe({
      next: (data) => {
        this.customers = data;
        this.cdr.detectChanges();
        console.log(this.customers);
      },
      error: (err) => {
      console.error('ERROR:', err);
    }
    });
  }
}
