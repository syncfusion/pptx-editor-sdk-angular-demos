import { NgModule, ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { PptxEditorDefaultComponent } from './default.component';
import { PptxEditorSlideNavigationComponent } from './slide-navigation.component';
import { PptxEditorSlideShowViewComponent } from './slide-show-view.component';
import { PptxEditorSlidePresenterViewComponent } from './slide-presenter-view.component';
import { PptxEditorNotesEditingComponent } from './notes-editing.component';
import { PptxEditorSlideDragAndDropComponent } from './slide-drag-and-drop.component';
import { PptxEditorRibbonCustomizationComponent } from './ribbon-customization.component';
import { PptxEditorViewOnlyComponent } from './view-only.component';
import { PptxEditorDocumentListComponent } from './document-list.component';
import { PptxEditorShapesComponent } from './shapes.component';
import { PptxEditorParagraphFormattingComponent } from './paragraph-formatting.component';

export const pptxEditorAppRoutes: Object[] = [
    // tslint:disable:max-line-length
    { path: ':theme/pptx-editor/default', component: PptxEditorDefaultComponent, name: 'Default Functionalities', type: 'new', order: '01', category: 'PPTX Editor', description: 'This example demonstrates how to view, present, navigate, and print PowerPoint presentations (PPTX) online using the PPTX editor' },
    { path: ':theme/pptx-editor/ribbon-customization', component: PptxEditorRibbonCustomizationComponent, name: 'Ribbon Customization', type: 'new', order: '02', category: 'Customization', description: 'This example demonstrates how to customize the PPTX Editor ribbon by showing or hiding tabs and groups, and enabling or disabling items.' },
    { path: ':theme/pptx-editor/slide-navigation', component: PptxEditorSlideNavigationComponent, name: 'Slide Navigation', type: 'new', order: '03', category: 'Navigation', description: 'This example demonstrates how to navigate PowerPoint presentation slides programmatically using navigation controls and direct slide number input' },
    { path: ':theme/pptx-editor/slide-show-view', component: PptxEditorSlideShowViewComponent, name: 'SlideShow View', type: 'new', order: '04', category: 'View', description: 'This example demonstrates how to launch the slide show inside the presentation area, not the full browser window' },
    { path: ':theme/pptx-editor/slide-presenter-view', component: PptxEditorSlidePresenterViewComponent, name: 'Presenter View', type: 'new', order: '04', category: 'View', description: 'This example demonstrates how to launch the presenter view inside the presentation area, not the full browser window' },
    { path: ':theme/pptx-editor/document-list', component: PptxEditorDocumentListComponent, name: 'Document List', type: 'new', order: '05', category: 'File Management', description: 'This example displays PowerPoint presentations in a list and opens them in view-only or editing mode.' },
    { path: ':theme/pptx-editor/notes-editing', component: PptxEditorNotesEditingComponent, name: 'Notes Editing', type: 'new', order: '06', category: 'Editing Features', description: 'This example demonstrates how to view and edit slide notes using the Notes pane, which is displayed by default when the presentation is loaded.' },
    { path: ':theme/pptx-editor/slide-drag-and-drop', component: PptxEditorSlideDragAndDropComponent, name: 'Slide Reordering', type: 'new', order: '06', category: 'Editing Features', description: 'This example demonstrates how to enable or disable slide drag-and-drop to reorder slides within the presentation.' },
    { path: ':theme/pptx-editor/paragraph-formatting', component: PptxEditorParagraphFormattingComponent, name: 'Paragraph Formatting', type: 'new', order: '06', category: 'Editing Features', description: 'This example demonstrates paragraph formatting options in the PPTX Editor, such as indentation and text alignment.' },
    { path: ':theme/pptx-editor/shapes', component: PptxEditorShapesComponent, name: 'Shapes', type: 'new', order: '06', category: 'Editing Features', description: 'This example demonstrates how to select, move, resize, and delete shapes such as rectangles and rounded rectangles in the PPTX Editor.' },
    { path: ':theme/pptx-editor/view-only', component: PptxEditorViewOnlyComponent, name: 'View Only', type: 'new', order: '07', category: 'View Only', description: 'This example demonstrates how to view, navigate, present, print, and export PowerPoint presentations (PPTX) online in view-only mode using the PPTX Editor.' },
    // tslint:enable:max-line-length
];

export const PptxEditorSampleModule: ModuleWithProviders<any> = RouterModule.forChild(pptxEditorAppRoutes);
export { PptxEditorDefaultComponent, PptxEditorRibbonCustomizationComponent, PptxEditorSlideNavigationComponent, PptxEditorSlideShowViewComponent, PptxEditorSlidePresenterViewComponent, PptxEditorNotesEditingComponent, PptxEditorSlideDragAndDropComponent, PptxEditorViewOnlyComponent, PptxEditorDocumentListComponent, PptxEditorShapesComponent, PptxEditorParagraphFormattingComponent };
