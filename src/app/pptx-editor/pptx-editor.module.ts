import { NgModule, ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { PptxEditorDefaultComponent } from './default.component';
import { PptxEditorSlideNavigationComponent } from './slide-navigation.component';
import { PptxEditorSlideShowViewComponent } from './slide-show-view.component';
import { PptxEditorSlidePresenterViewComponent } from './slide-presenter-view.component';
import { PptxEditorRibbonCustomizationComponent } from './ribbon-customization.component';

export const pptxEditorAppRoutes: Object[] = [
    // tslint:disable:max-line-length
    { path: ':theme/pptx-editor/default', component: PptxEditorDefaultComponent, name: 'Default functionalities', type: 'new', order: '01', category: 'PPTX Editor', description: 'This example demonstrates how to view, present, navigate, and print PowerPoint presentations (PPTX) online using the PPTX editor' },
    { path: ':theme/pptx-editor/slide-navigation', component: PptxEditorSlideNavigationComponent, name: 'Slide Navigation', type: 'new', order: '03', category: 'Navigation', description: 'This example demonstrates how to navigate PowerPoint presentation slides programmatically using navigation controls and direct slide number input' },
    { path: ':theme/pptx-editor/slide-show-view', component: PptxEditorSlideShowViewComponent, name: 'SlideShow View', type: 'new', order: '04', category: 'View', description: 'This example demonstrates how to launch the slide show inside the presentation area, not the full browser window' },
    { path: ':theme/pptx-editor/slide-presenter-view', component: PptxEditorSlidePresenterViewComponent, name: 'Slide Presenter View', type: 'new', order: '04', category: 'View', description: 'This example demonstrates how to launch the presenter view inside the presentation area, not the full browser window' },
    { path: ':theme/pptx-editor/ribbon-customization', component: PptxEditorRibbonCustomizationComponent, name: 'Ribbon Customization', type: 'new', order: '02', category: 'Customization', description: 'This example demonstrates how to customize the PPTX Editor ribbon by showing or hiding tabs and groups, and enabling or disabling items.' },
    // tslint:enable:max-line-length
];

export const PptxEditorSampleModule: ModuleWithProviders<any> = RouterModule.forChild(pptxEditorAppRoutes);
export { PptxEditorDefaultComponent, PptxEditorRibbonCustomizationComponent, PptxEditorSlideNavigationComponent, PptxEditorSlideShowViewComponent, PptxEditorSlidePresenterViewComponent };
