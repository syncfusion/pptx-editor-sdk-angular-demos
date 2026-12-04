import { Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import { CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService
} from '@syncfusion/ej2-angular-pptxeditor';

// Built-in ribbon identifiers
const HOME_TAB_ID = 'pptx-ribbon-tab-home';
const SLIDESHOW_TAB_ID = 'pptx-ribbon-tab-slideshow';
const CLIPBOARD_GROUP_ID = 'pptx-ribbon-group-clipboard';
const FONT_BOLD_ITEM_ID = 'pptx-ribbon-font-bold';

/**
 * Ribbon customization PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'ribbon-customization.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [PptxEditorComponent, CheckBoxModule, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService]
})
export class PptxEditorRibbonCustomizationComponent {
    @ViewChild('pptxeditor')
    public editor: PptxEditorComponent;

    public homeTabChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.showRibbonTab(HOME_TAB_ID);
        } else {
            this.editor.hideRibbonTab(HOME_TAB_ID);
        }
    }

    public clipboardGroupChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.showRibbonGroup(CLIPBOARD_GROUP_ID);
        } else {
            this.editor.hideRibbonGroup(CLIPBOARD_GROUP_ID);
        }
    }

    public boldItemChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.enableRibbonItem(FONT_BOLD_ITEM_ID);
        } else {
            this.editor.disableRibbonItem(FONT_BOLD_ITEM_ID);
        }
    }

    public slideShowTabChange(args: { checked: boolean }): void {
        if (args.checked) {
            this.editor.showRibbonTab(SLIDESHOW_TAB_ID);
        } else {
            this.editor.hideRibbonTab(SLIDESHOW_TAB_ID);
        }
    }
}
