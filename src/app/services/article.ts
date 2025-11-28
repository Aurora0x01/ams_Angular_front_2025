import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Article {
   constructor(public http:HttpClient) //injection de dépendence
  {

  }
   getArticles(){
    return this.http.get(environment.baseUrl +"articles/");
  }
  deleteArticle(id:any){
    return this.http.delete(environment.baseUrl +"articles/"+id);
  }
   addArticle(article: any, idProvider:number): Observable<any> {
    return this.http.post<any>(environment.baseUrl +"articles/" + idProvider, article);
  }
    getArticleById(id:any){
    return this.http.get(environment.baseUrl +"articles/"+id);
   }
  updateArticle(article:any){
    return this.http.post(environment.baseUrl +"articles/",article);
  }

}
