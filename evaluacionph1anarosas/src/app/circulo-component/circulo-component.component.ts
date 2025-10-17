import { Component, OnInit } from '@angular/core';
import { IonInput, IonButton } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-circulo-component',
  templateUrl: './circulo-component.component.html',
  styleUrls: ['./circulo-component.component.scss'],
  standalone: true,
  imports: [IonInput, IonButton, FormsModule, CommonModule, NgIf]
})
export class CirculoComponentComponent implements OnInit {
  radio: number = 0;
  resultado: number = 0;
  constructor() { }

  ngOnInit() { }

  calcularPerimetro() {
    this.resultado = Math.round((2 * Math.PI * this.radio) * 100) / 100;
  }

}

export class AppModule { }


