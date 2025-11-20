import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

export interface Photo {
  id: string;
  path: string;
  breed: string;
  dateOfBirth: string;
  price: number;
}

@Injectable({
  providedIn: 'root'
})
export class PhotoService {
  private readonly LOCAL_STORAGE_KEY = 'photo_gallery_data_v2';
  private _photos = new BehaviorSubject<Photo[]>([]);

  photos$: Observable<Photo[]> = this._photos.asObservable();

  constructor() {
    this.loadPhotos();
  }

  private loadPhotos(): void {
    const storedPhotos = localStorage.getItem(this.LOCAL_STORAGE_KEY);
    if (storedPhotos) {
      this._photos.next(JSON.parse(storedPhotos));
    } else {
      // If no data in localStorage, load initial dummy data
      const initialPhotos: Photo[] = [
        {
          id: 'photo1',
          path: 'assets/photos/photo1.jpg',
          breed: 'Golden Retriever',
          dateOfBirth: '2024-01-15',
          price: 1200
        },
        {
          id: 'photo2',
          path: 'assets/photos/photo2.jpg',
          breed: 'Labrador',
          dateOfBirth: '2023-11-20',
          price: 1000
        },
        {
          id: 'photo3',
          path: 'assets/photos/photo3.jpg',
          breed: 'Poodle',
          dateOfBirth: '2024-03-01',
          price: 1500
        },
      ];
      this._photos.next(initialPhotos);
      this.savePhotos(initialPhotos);
    }
  }

  private savePhotos(photos: Photo[]): void {
    localStorage.setItem(this.LOCAL_STORAGE_KEY, JSON.stringify(photos));
  }

  getPhotos(): Observable<Photo[]> {
    return this.photos$;
  }

  updatePhoto(updatedPhoto: Photo): void {
    const currentPhotos = this._photos.getValue();
    const index = currentPhotos.findIndex(p => p.id === updatedPhoto.id);
    if (index > -1) {
      currentPhotos[index] = updatedPhoto;
      this._photos.next(currentPhotos);
      this.savePhotos(currentPhotos);
    }
  }

  deletePhoto(id: string): void {
    let currentPhotos = this._photos.getValue();
    currentPhotos = currentPhotos.filter(p => p.id !== id);
    this._photos.next(currentPhotos);
    this.savePhotos(currentPhotos);
  }

  addPhoto(newPhoto: Photo): void {
    const currentPhotos = this._photos.getValue();
    this._photos.next([...currentPhotos, newPhoto]);
    this.savePhotos([...currentPhotos, newPhoto]);
  }
}
