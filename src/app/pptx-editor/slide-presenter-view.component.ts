import { Component, ViewEncapsulation, ViewChild, ElementRef } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService, EditorService
} from '@syncfusion/ej2-angular-pptxeditor';

/**
 * Presenter View PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'slide-presenter-view.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService, EditorService]
})
export class PptxEditorSlidePresenterViewComponent {
    @ViewChild('editor') public editor!: PptxEditorComponent;
    @ViewChild('host') public host!: ElementRef;

    public startView(): void {
        if (!this.editor || !this.host) { return; }
        const proto: any = Element.prototype;
        const requestFullscreen = proto.requestFullscreen;
        const webkitRequestFullscreen = proto.webkitRequestFullscreen;
        proto.requestFullscreen = () => Promise.resolve();
        proto.webkitRequestFullscreen = undefined;
        try {
            this.editor.startPresenterView();
        } finally {
            proto.requestFullscreen = requestFullscreen;
            proto.webkitRequestFullscreen = webkitRequestFullscreen;
        }
        const overlay = document.body.querySelector(':scope > .ej2-pptx-slideshow');
        if (overlay) {
            this.host.nativeElement.appendChild(overlay);
            window.dispatchEvent(new Event('resize'));
        }
    }
}
