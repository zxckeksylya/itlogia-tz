// directives/image-modal.directive.ts
import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

@Directive({
  selector: '[appImageModal]',
})
export class ImageModalDirective implements OnInit {
  @Input('appImageModal') imageSrc: string = '';
  @Input() modalTitle: string = 'Изображение';
  @Input() maxWidth: string = '90vw';
  @Input() maxHeight: string = '90vh';

  private modalElement: HTMLElement | null = null;

  constructor(private el: ElementRef, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    // Делаем изображение кликабельным
    this.el.nativeElement.style.cursor = 'pointer';
    this.el.nativeElement.style.transition = 'transform 0.2s ease';

    // Если src не передан, используем src самого изображения
    if (!this.imageSrc && this.el.nativeElement.src) {
      this.imageSrc = this.el.nativeElement.src;
    }
  }

  @HostListener('click')
  openModal(): void {
    if (!this.imageSrc) return;

    this.createModal();
    this.showModal();
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.nativeElement.style.transform = 'scale(1.02)';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.transform = 'scale(1)';
  }

  private createModal(): void {
    // Создаем модальное окно
    this.modalElement = document.createElement('div');
    this.modalElement.className = 'image-modal-overlay';
    this.modalElement.innerHTML = `
      <div class="image-modal-content">
        <div class="image-modal-header">
          <h3 class="image-modal-title">${this.modalTitle}</h3>
          <button class="image-modal-close">&times;</button>
        </div>
        <div class="image-modal-body">
          <img 
            src="${this.imageSrc}" 
            alt="${this.modalTitle}"
            class="image-modal-img"
            style="max-width: ${this.maxWidth}; max-height: ${this.maxHeight}; width:100%; height:100%"
          >
        </div>
      </div>
    `;

    // Добавляем обработчики событий
    const closeBtn = this.modalElement.querySelector('.image-modal-close');
    closeBtn?.addEventListener('click', () => this.closeModal());

    this.modalElement.addEventListener('click', (event: Event) => {
      if (event.target === this.modalElement) {
        this.closeModal();
      }
    });

    // Добавляем обработчик клавиатуры
    document.addEventListener('keydown', this.handleKeydown.bind(this));
  }

  private showModal(): void {
    if (!this.modalElement) return;

    document.body.appendChild(this.modalElement);
    document.body.style.overflow = 'hidden'; // Блокируем скролл

    // Анимация появления
    setTimeout(() => {
      this.modalElement?.classList.add('active');
    }, 10);
  }

  private closeModal(): void {
    if (!this.modalElement) return;

    this.modalElement.classList.remove('active');

    setTimeout(() => {
      this.modalElement?.remove();
      this.modalElement = null;
      document.body.style.overflow = '';
      document.removeEventListener('keydown', this.handleKeydown.bind(this));
    }, 300);
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeModal();
    }
  }
}
