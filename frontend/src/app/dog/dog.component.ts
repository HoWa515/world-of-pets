import { Component } from '@angular/core';

@Component({
  selector: 'app-dog',
  standalone: true,
  imports: [],
  templateUrl: './dog.component.html',
  styleUrl: './dog.component.css',
})
export class DogComponent {
  dogs!: { id: string; name: string; desc: string }[];

  async findDogs() {
    console.log('Finding dogs....');
    const res = await fetch('http://127.0.0.1:3000/dogs');
    const data: { id: string; name: string; desc: string }[] = await res.json();
    this.dogs = data.map((dog) => {
      return { id: dog.id, name: dog.name, desc: dog.desc };
    });
  }
}
