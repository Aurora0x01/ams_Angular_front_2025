import {Component, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {Authentification} from '../services/authentification';

@Component({
  selector: 'app-logout',
  standalone: false,
  templateUrl: './logout.html',
  styleUrl: './logout.css'
})
export class Logout implements OnInit {

  constructor(
    private authenticationService: Authentification, private router: Router) {

  }

  ngOnInit() {
    this.authenticationService.logOut();
    this.router.navigate(['login']);
  }

}
