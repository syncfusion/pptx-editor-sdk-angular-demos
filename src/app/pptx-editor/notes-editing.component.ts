import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService, EditorService
} from '@syncfusion/ej2-angular-pptxeditor';

/**
 * Notes Editing PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'notes-editing.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService, EditorService]
})
export class PptxEditorNotesEditingComponent {
    @ViewChild('editor') public editor!: PptxEditorComponent;

    public onDocumentLoad(): void {
        setTimeout(() => this.editor.showNotes());
    }
}
