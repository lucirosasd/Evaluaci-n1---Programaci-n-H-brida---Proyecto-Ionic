import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { CirculoComponentComponent } from '../circulo-component/circulo-component.component';
import { TrianguloComponentComponent } from '../triangulo-component/triangulo-component.component';
import { IonItem, IonList, IonSelect, IonSelectOption, IonText } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,
    CirculoComponentComponent, TrianguloComponentComponent,
    IonItem, IonList, IonSelect, IonSelectOption, IonText, FormsModule,
    CommonModule, NgIf],
  standalone: true,
})

export class HomePage {
  seleccion: string = '';
  constructor() { }
}

export abstract class FiguraGeometrica {
  nombre: string

  constructor(nombre: string) {
    this.nombre = nombre
  }

  abstract calcularPerimetro(): number
}

class Circulo extends FiguraGeometrica {
  radio: number

  constructor(nombre: string, radio: number) {
    super(nombre)
    this.radio = radio
  }

  override calcularPerimetro(): number {
    return this.radio * Math.PI * 2
  }
}

class TrianguloEscaleno extends FiguraGeometrica {
  ladoA: number
  ladoB: number
  ladoC: number

  constructor(nombre: string, ladoA: number, ladoB: number, ladoC: number) {
    super(nombre)
    this.ladoA = ladoA
    this.ladoB = ladoB
    this.ladoC = ladoC
  }

  override calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC
  }


}

class TrianguloEquilatero extends TrianguloEscaleno {

  constructor(nombre: string, ladoA: number, ladoB: number, ladoC: number) {
    super(nombre, ladoA, ladoB, ladoC)
  }

  override calcularPerimetro(): number {
    return this.ladoA * 3
  }
}


