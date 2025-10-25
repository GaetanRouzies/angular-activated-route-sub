import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  activatedRoute = inject(ActivatedRoute);

  ngOnInit() {
    console.log('@ProductDetails ngOnInit')
    this.activatedRoute.params.subscribe((params) => {
      console.log('Product ID:', params['id']);
    });
  }
}
