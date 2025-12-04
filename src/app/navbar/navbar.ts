import { Component } from '@angular/core';
import {Authentification} from '../services/authentification';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
constructor(protected authentificationservice: Authentification) {
}
}
