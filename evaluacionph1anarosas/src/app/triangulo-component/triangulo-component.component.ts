import { Component, OnInit } from '@angular/core';
import { IonInput, IonButton } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgIf } from '@angular/common';



@Component({
  selector: 'app-triangulo-component',
  templateUrl: './triangulo-component.component.html',
  styleUrls: ['./triangulo-component.component.scss'],
  standalone: true,
  imports: [IonInput, IonButton, FormsModule, CommonModule, NgIf]
})
export class TrianguloComponentComponent implements OnInit {
  ladoA: number = 0;
  ladoB: number = 0;
  ladoC: number = 0;
  resultado: number = 0;
  constructor() { }

  ngOnInit() { }

  calcularPerimetro() {
    this.resultado = Number(this.ladoA) + Number(this.ladoB) + Number(this.ladoC);
  }

}
