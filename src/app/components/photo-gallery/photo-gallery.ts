import { Component, OnInit } from '@angular/core';
import { Photo, PhotoService } from '../../services/photo.service';
import { CommonModule, DatePipe, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ImageGalleryModal } from '../image-gallery-modal/image-gallery-modal';
import { AdminAuthService } from '../../services/admin-auth.service';
import { Observable } from 'rxjs';

type ViewMode = 'list' | 'thumbnail';

@Component({
  selector: 'app-photo-gallery',
  standalone: true,
  imports: [CommonModule, DatePipe, CurrencyPipe, FormsModule, ImageGalleryModal],
  templateUrl: './photo-gallery.html',
  styleUrl: './photo-gallery.scss'
})
export class PhotoGallery implements OnInit {
  photos: Photo[] = [];
  viewMode: ViewMode = 'thumbnail';
  thumbnailSize: number = 150;

  showModal: boolean = false;
  selectedImageIndex: number = 0;

  isAdminLoggedIn$: Observable<boolean>;

  editingPhotoId: string | null = null;
  editedPhoto: Photo | null = null;

  selectedPhotoIds: Set<string> = new Set<string>();

  constructor(private photoService: PhotoService, private adminAuthService: AdminAuthService) {
    this.isAdminLoggedIn$ = this.adminAuthService.isAdminLoggedIn$;
  }

  ngOnInit(): void {
    this.photoService.getPhotos().subscribe(photos => {
      this.photos = photos;
      this.selectedPhotoIds.clear();
    });
  }

  changeViewMode(mode: ViewMode): void {
    this.viewMode = mode;
  }

  updateThumbnailSize(event: Event): void {
    this.thumbnailSize = +(event.target as HTMLInputElement).value;
  }

  openModal(index: number): void {
    this.selectedImageIndex = index;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  startEdit(photo: Photo): void {
    this.editingPhotoId = photo.id;
    this.editedPhoto = { ...photo };
  }

  saveEdit(): void {
    if (this.editedPhoto) {
      this.photoService.updatePhoto(this.editedPhoto);
      this.cancelEdit();
    }
  }

  cancelEdit(): void {
    this.editingPhotoId = null;
    this.editedPhoto = null;
  }

  togglePhotoSelection(photoId: string): void {
    if (this.selectedPhotoIds.has(photoId)) {
      this.selectedPhotoIds.delete(photoId);
    } else {
      this.selectedPhotoIds.add(photoId);
    }
  }

  isPhotoSelected(photoId: string): boolean {
    return this.selectedPhotoIds.has(photoId);
  }

  deleteSelectedPhotos(): void {
    if (confirm(`Are you sure you want to delete ${this.selectedPhotoIds.size} selected photos?`)) {
      this.selectedPhotoIds.forEach(id => {
        this.photoService.deletePhoto(id);
      });
      this.selectedPhotoIds.clear();
    }
  }

  onFileSelected(event: Event): void {
    const element = event.currentTarget as HTMLInputElement;
    let fileList: FileList | null = element.files;
    if (fileList) {
      for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const reader = new FileReader();

        reader.onload = (e: any) => {
          const imageUrl = e.target.result;
          const fileName = file.name.split('.').slice(0, -1).join('.'); // Get file name without extension

          const newPhoto: Photo = {
            id: `photo-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`, // Simple unique ID
            breed: fileName,
            dateOfBirth: '01/01/1900',
            price: 0, // Corrected to number
            path: imageUrl // Corrected to path
          };
          this.photoService.addPhoto(newPhoto);
        };
        reader.readAsDataURL(file);
      }
    }
  }

}