import { Component, ViewEncapsulation } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService, EditorService
} from '@syncfusion/ej2-angular-pptxeditor';

/**
 * Slide Reordering PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'slide-drag-and-drop.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService, EditorService]
})
export class PptxEditorSlideDragAndDropComponent {
    public enabled: boolean = true;

    public onChange(args: { checked: boolean }): void {
        this.enabled = args.checked;
    }
}
