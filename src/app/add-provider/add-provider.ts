import { Component } from '@angular/core';
import { Provider } from '../services/provider';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-provider',
  standalone: false,
  templateUrl: './add-provider.html',
  styleUrl: './add-provider.css'
})
export class AddProvider {
  selectedFile!: File;
  constructor(private providerService: Provider, private router:Router) { // injection de la dépendance:le service Users
  }

  ngOnInit(): void {

  }

  public onFileChanged(event:any) {
    //Select File
    this.selectedFile = event.target.files[0];
    //console.log(this.selectedFile);
  }

  saveProvider(myform:any) {
    const provider = new FormData();
    provider.append('imageFile', this.selectedFile,this.selectedFile.name);
    //provider.append('imageName',this.selectedFile.name);
    provider.append('name', myform.name);
    provider.append('email', myform.email);
    provider.append('address', myform.address);

    this.providerService.saveProvider(provider).subscribe(
      (response) =>{
        console.log(response);
        this.router.navigate(['listProviders']);
      }, error => {
        console.error(error);
        // Handle error, e.g., show an error message
        console.error('Erreur ajout provider', error);
      }
    );

  }
  /* saveProvider(provider: any) {
     this.providerService.saveProvider(provider).subscribe(
       {
       next: (data: any) => {
         this.router.navigate(['listProviders']);

       },
       error: (err) => {
         console.error('Erreur ajout provider', err);

       }
     });
   }*/
}
