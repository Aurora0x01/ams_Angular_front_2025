import {Component, OnInit} from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {Provider} from '../services/provider';
import {Article} from '../services/article';

@Component({
  selector: 'app-update-article',
  standalone: false,
  templateUrl: './update-article.html',
  styleUrl: './update-article.css'
})
export class UpdateArticle implements OnInit{
  idArticle: any;
  article = new BehaviorSubject<any | null>(null);

  // Variables pour stocker les valeurs modifiables
  articleLabel: string = '';
  articlePrix: number = 0;
  selectedProviderId: number = 0;

  providers: any;
  currentProviderName: string = '';

  constructor(
    private activatedRoute: ActivatedRoute,
    private providerService: Provider,
    protected router: Router,
    private articleService: Article
  ) {}

  ngOnInit(): void {
    this.loadProviders();
    this.loadArticle();
  }

  loadArticle(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      this.idArticle = params.get('id');

      if (this.idArticle) {
        this.articleService.getArticleById(this.idArticle).subscribe({
          next: (data: any) => {
            this.article.next(data);
            // Initialisation des valeurs avec les données de l'article
            this.articleLabel = data.libelle;
            this.articlePrix = data.price;
            this.selectedProviderId = data.provider?.id || data.idProvider;

            // Stocker le nom du fournisseur actuel pour l'affichage
            if (data.provider) {
              this.currentProviderName = data.provider.name;
            }

            console.log('Article chargé:', data);
          },
          error: (err) => {
            console.error('Erreur récupération article', err);
            alert('Erreur lors du chargement de l\'article');
          }
        });
      }
    });
  }

  loadProviders(): void {
    this.providerService.getProviders().subscribe({
      next: (data) => {
        this.providers = data;
        console.log('Fournisseurs chargés:', data);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des fournisseurs:', err);
      }
    });
  }

  updateArticle(): void {
    if (!this.articleLabel || !this.articlePrix || !this.selectedProviderId) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const articleUpdated = {
      id: parseInt(this.idArticle),
      libelle: this.articleLabel,
      price: parseFloat(this.articlePrix.toString()),
      idProvider: parseInt(this.selectedProviderId.toString())
    };

    console.log('Article à mettre à jour:', articleUpdated);

    this.articleService.updateArticle(articleUpdated).subscribe({
      next: (data: any) => {
        alert('Article mis à jour avec succès!');
        this.router.navigate(['/listArticles']);
      },
      error: (err) => {
        console.error('Erreur mise à jour article', err);
        alert('Erreur lors de la mise à jour de l\'article');
      }
    });
  }

  // Méthode pour réinitialiser les modifications
  resetForm(): void {
    this.article.subscribe(currentArticle => {
      if (currentArticle) {
        this.articleLabel = currentArticle.libelle;
        this.articlePrix = currentArticle.price;
        this.selectedProviderId = currentArticle.provider?.id || currentArticle.idProvider;
      }
    });
  }
  // Ajoutez cette méthode dans votre component
  getProviderName(providerId: number): string {
    const provider = this.providers.find((p: { id: number; }) => p.id === providerId);
    return provider ? provider.name : 'Non trouvé';
  }
}
