import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService, EditorService,
    RibbonTabId, RibbonGroupId, RibbonItemId
} from '@syncfusion/ej2-angular-pptxeditor';

/**
 * Ribbon customization PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'ribbon-customization.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService, EditorService]
})
export class PptxEditorRibbonCustomizationComponent {
    @ViewChild('pptxeditor')
    public editor: PptxEditorComponent;

    public homeTabChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.showRibbonTab(RibbonTabId.Home);
        } else {
            this.editor.hideRibbonTab(RibbonTabId.Home);
        }
    }

    public clipboardGroupChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.showRibbonGroup(RibbonGroupId.Clipboard);
        } else {
            this.editor.hideRibbonGroup(RibbonGroupId.Clipboard);
        }
    }

    public boldItemChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.showRibbonItem(RibbonItemId.FontBold);
        } else {
            this.editor.hideRibbonItem(RibbonItemId.FontBold);
        }
    }

    public copyItemChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.enableRibbonItem(RibbonItemId.Copy);
        } else {
            this.editor.disableRibbonItem(RibbonItemId.Copy);
        }
    }
}
