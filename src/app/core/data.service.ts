import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, tap, shareReplay } from 'rxjs/operators';

export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  private postsCache$: Observable<Post[]> | null = null;
  private loadingSubject = new BehaviorSubject<boolean>(false);
  private errorSubject = new BehaviorSubject<string | null>(null);

  public loading$ = this.loadingSubject.asObservable();
  public error$ = this.errorSubject.asObservable();

  constructor(private http: HttpClient) {}

  getPosts(): Observable<Post[]> {
    if (this.postsCache$) {
      return this.postsCache$;
    }

    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    this.postsCache$ = this.http.get<Post[]>(this.apiUrl).pipe(
      tap(() => this.loadingSubject.next(false)),
      catchError(error => {
        this.loadingSubject.next(false);
        this.errorSubject.next('Failed to load posts. Please try again later.');
        return throwError(() => error);
      }),
      shareReplay(1)
    );

    return this.postsCache$;
  }

  clearCache(): void {
    this.postsCache$ = null;
  }
}
