import { NgModule, ModuleWithProviders } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { PptxEditorDefaultComponent } from './default.component';

export const pptxEditorAppRoutes: Object[] = [
    // tslint:disable:max-line-length
    { path: ':theme/pptx-editor/default', component: PptxEditorDefaultComponent, name: 'Default functionalities', type: 'new', order: '01', category: 'PPTX Editor', description: 'This example demonstrates how to view, present, navigate, and print PowerPoint presentations (PPTX) online using the PPTX editor' },
    // tslint:enable:max-line-length
];

export const PptxEditorSampleModule: ModuleWithProviders<any> = RouterModule.forChild(pptxEditorAppRoutes);
export { PptxEditorDefaultComponent };