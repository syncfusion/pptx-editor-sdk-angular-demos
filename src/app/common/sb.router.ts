import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

// Syncfusion
import { PptxEditorSampleModule } from '../pptx-editor/pptx-editor.module';

const appRoutes: any = [
    { path: 'pptx-editor', loadChildren: PptxEditorSampleModule },
    { path: ':theme/pptx-editor/:sample', redirectTo: 'material/pptx-editor/default' }
];


@NgModule({
    imports: [
        PptxEditorSampleModule,
        RouterModule.forRoot(appRoutes)
    ],
    declarations: [
    ],
    exports: [
        RouterModule,
    ]
})
export class SBRoutingModule { }