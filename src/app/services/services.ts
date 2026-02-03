import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, Post } from '../core/data.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TruncatePipe } from '../pipes/truncate.pipe';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule, TruncatePipe],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent implements OnInit {
  posts$!: Observable<Post[]>;
  filteredPosts$!: Observable<Post[]>;
  loading$!: Observable<boolean>;
  error$!: Observable<string | null>;
  searchTerm: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.posts$ = this.dataService.getPosts();
    this.filteredPosts$ = this.posts$;
    this.loading$ = this.dataService.loading$;
    this.error$ = this.dataService.error$;
  }

  onSearch(): void {
    if (!this.searchTerm.trim()) {
      this.filteredPosts$ = this.posts$;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.filteredPosts$ = this.posts$.pipe(
      map(posts => posts.filter(post =>
        post.title.toLowerCase().includes(term) ||
        post.body.toLowerCase().includes(term)
      ))
    );
  }
}
