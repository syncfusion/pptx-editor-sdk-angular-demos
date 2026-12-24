import { Component, ViewEncapsulation, ViewChild } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService, EditorService
} from '@syncfusion/ej2-angular-pptxeditor';

/**
 * Slide Navigation PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'slide-navigation.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService, EditorService]
})
export class PptxEditorSlideNavigationComponent {
    @ViewChild('editor') public editor!: PptxEditorComponent;

    public current: number = 1;
    public total: number = 0;
    public inputValue: string = '1';

    public sync(): void {
        if (!this.editor) { return; }
        const current = this.editor.slideIndex + 1;
        this.total = this.editor.slideCount;
        this.current = current;
        this.inputValue = String(current);
    }

    public goTo(slideNumber: number): void {
        if (!this.editor || this.editor.slideCount < 1 || isNaN(slideNumber)) {
            this.sync();
            return;
        }
        const clamped = Math.min(Math.max(Math.trunc(slideNumber), 1), this.editor.slideCount);
        this.editor.goToSlide(clamped - 1);
        this.sync();
    }

    public parseInput(): number {
        return parseInt(this.inputValue, 10);
    }

    public onKeyDown(event: KeyboardEvent): void {
        if (event.key === 'Enter') {
            this.goTo(this.parseInput());
        }
    }
}
