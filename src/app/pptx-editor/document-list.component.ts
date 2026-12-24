import { ChangeDetectorRef, Component, ViewEncapsulation } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { SBDescriptionComponent } from '../common/dp.component';
import { SBActionDescriptionComponent } from '../common/adp.component';
import {
    PptxEditorComponent, MagnificationService, NavigationService,
    PrintService, SlideShowService, ThumbnailViewService, ToolbarService, EditorService
} from '@syncfusion/ej2-angular-pptxeditor';

export interface PresentationSource {
    FileName: string;
    Document: string;
    Author: string;
}

/**
 * Document List PPTX editor sample
 */
@Component({
    selector: 'control-content',
    templateUrl: 'document-list.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [NgFor, NgIf, PptxEditorComponent, SBActionDescriptionComponent, SBDescriptionComponent],
    providers: [ToolbarService, ThumbnailViewService, MagnificationService, NavigationService, PrintService, SlideShowService, EditorService],
    styles: [`
            .pptx-document-list .document-list-grid {
                overflow-x: auto;
            }
            .pptx-document-list .document-list-table {
                width: 100%;
                border-collapse: collapse;
                border: 1px solid #d7d7d7;
                table-layout: fixed;
            }
            .pptx-document-list .document-list-table th,
            .pptx-document-list .document-list-table td {
                padding: 12px 10px;
                border-bottom: 1px solid #d7d7d7;
                text-align: left;
                overflow-wrap: anywhere;
            }
            .pptx-document-list .document-list-table th {
                font-weight: 600;
            }
            .pptx-document-list .document-list-table th:last-child,
            .pptx-document-list .document-list-table td:last-child {
                width: 33.33%;
                text-align: center;
            }
            .pptx-document-list .document-list-table th:first-child,
            .pptx-document-list .document-list-table th:nth-child(2),
            .pptx-document-list .document-list-table td:first-child,
            .pptx-document-list .document-list-table td:nth-child(2) {
                width: 33.33%;
            }
            .pptx-document-list .document-list-table tbody tr:hover {
                background-color: rgba(0, 0, 0, 0.04);
            }
            .pptx-document-list .document-list-file {
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }
            .pptx-document-list .document-list-file-icon {
                display: inline-flex;
                flex-shrink: 0;
            }
            .pptx-document-list .document-list-file svg {
                width: 30px;
                height: 31px;
                flex-shrink: 0;
            }
            .pptx-document-list .document-list-action {
                width: 28px;
                height: 28px;
                min-width: 28px;
                min-height: 28px;
                margin: 0 4px;
                padding: 4px;
                border: 1px solid transparent;
                border-radius: 4px;
                background: transparent;
                color: #7a8a99;
                cursor: pointer;
            }
            .pptx-document-list .document-list-action:hover {
                border-color: #ccc;
                background-color: #f5f5f5;
            }
            .pptx-document-list .document-list-action:focus-visible {
                outline: 2px solid currentColor;
                outline-offset: 2px;
            }
            .pptx-document-list .document-list-action-icon {
                font-size: 16px;
                line-height: 1;
            }
            .presentation-dialog-overlay {
                position: fixed;
                inset: 0;
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: clamp(16px, 4vh, 40px) clamp(16px, 4vw, 48px);
                box-sizing: border-box;
                overflow: auto;
                background: rgba(0, 0, 0, 0.45);
            }
            .presentation-dialog {
                display: flex;
                flex-direction: column;
                width: 100%;
                max-width: 1280px;
                height: 100%;
                min-height: 0;
                max-height: 100%;
                padding: 16px;
                border: 1px solid #d7d7d7;
                border-radius: 4px;
                background: #fff;
                box-sizing: border-box;
            }
            .presentation-dialog-header {
                display: flex;
                flex-shrink: 0;
                align-items: flex-start;
                justify-content: space-between;
                gap: 16px;
                margin-bottom: 12px;
            }
            .presentation-dialog-header h2 {
                margin: 0;
                font-size: 18px;
                font-weight: 600;
            }
            .presentation-mode {
                display: inline-block;
                margin-top: 4px;
                color: #5f6b75;
                font-size: 13px;
            }
            .presentation-load-status {
                flex-shrink: 0;
                padding: 8px 0;
            }
            .presentation-editor {
                flex: 1 1 0;
                width: 100%;
                min-height: 0;
            }
            @media (max-width: 600px) {
                .pptx-document-list .document-list-table {
                    min-width: 520px;
                }
                .presentation-dialog {
                    padding: 10px;
                }
            }
    `]
})
export class PptxEditorDocumentListComponent {
    public selected: { presentation: PresentationSource, isEdit: boolean } | null = null;
    public status: string = '';
    public pptxFileIconSvg: SafeHtml;
    public data: PresentationSource[] = [
        { FileName: 'Sample.pptx', Document: 'https://document.syncfusion.com/content/pptxeditor-resources/Sample.pptx', Author: 'Syncfusion' },
        { FileName: 'ParagraphFormatting.pptx', Document: 'https://document.syncfusion.com/content/pptxeditor-resources/ParagraphFormatting.pptx', Author: 'Syncfusion' },
        { FileName: 'Shapes.pptx', Document: 'https://document.syncfusion.com/content/pptxeditor-resources/Shapes.pptx', Author: 'Syncfusion' }
    ];

    constructor(sanitizer: DomSanitizer, private changeDetector: ChangeDetectorRef) {
        // The icon is a static, trusted SVG defined in this file.
        this.pptxFileIconSvg = sanitizer.bypassSecurityTrustHtml(PPTX_FILE_ICON_SVG);
    }

    public openPresentation(presentation: PresentationSource, isEdit: boolean): void {
        // Remove the current editor first so a fresh instance is created for the new selection.
        this.selected = null;
        this.changeDetector.detectChanges();
        this.status = 'Loading presentation...';
        this.selected = { presentation, isEdit };
    }

    public closePresentation(): void {
        this.selected = null;
    }

    public onDocumentLoad(): void {
        this.status = '';
    }

    public onLoadFailed(args: any): void {
        this.status = 'Unable to load presentation (' + args.code + ').';
    }
}

const PPTX_FILE_ICON_SVG: string = "<svg width=\"42\" height=\"43\" viewBox=\"0 0 42 43\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<g filter=\"url(#filter0_d_14497_6)\">\n<g filter=\"url(#filter1_ii_14497_6)\">\n<path d=\"M9.43308 8.73441C9.43308 7.19145 10.6839 5.94063 12.2269 5.94063H32.4818C34.0247 5.94063 35.2755 7.19145 35.2755 8.73441V33.8784C35.2755 35.4214 34.0247 36.6722 32.4817 36.6722H12.2269C10.6839 36.6722 9.43308 35.4214 9.43308 33.8784V8.73441Z\" fill=\"white\"/>\n</g>\n<rect x=\"13.6247\" y=\"23.7512\" width=\"17.4611\" height=\"2.79378\" rx=\"1.39689\" fill=\"#F4E1D8\"/>\n<rect x=\"13.6247\" y=\"28.9894\" width=\"17.4611\" height=\"2.79378\" rx=\"1.39689\" fill=\"#F4E1D8\"/>\n<rect x=\"5.94063\" y=\"22.7037\" width=\"23.7471\" height=\"11.1751\" rx=\"1.39689\" fill=\"#D74B1F\"/>\n<path d=\"M9.81986 25.0128C10.5276 25.0128 11.0441 25.1654 11.3692 25.4705C11.6943 25.7731 11.8569 26.1907 11.8569 26.7234C11.8569 26.9635 11.8206 27.1936 11.7481 27.4137C11.6756 27.6313 11.5568 27.8251 11.3917 27.9952C11.2291 28.1652 11.0116 28.3003 10.739 28.4003C10.4664 28.4979 10.13 28.5466 9.72983 28.5466H9.23089V30.4974H8.06795V25.0128H9.81986ZM9.75984 25.9657H9.23089V27.5938H9.61353C9.83111 27.5938 10.0199 27.565 10.18 27.5075C10.3401 27.45 10.4639 27.3599 10.5514 27.2374C10.6389 27.1148 10.6827 26.9573 10.6827 26.7647C10.6827 26.4946 10.6077 26.2945 10.4576 26.1645C10.3075 26.0319 10.075 25.9657 9.75984 25.9657ZM14.6442 25.0128C15.3519 25.0128 15.8684 25.1654 16.1935 25.4705C16.5186 25.7731 16.6812 26.1907 16.6812 26.7234C16.6812 26.9635 16.6449 27.1936 16.5724 27.4137C16.4999 27.6313 16.3811 27.8251 16.216 27.9952C16.0535 28.1652 15.8359 28.3003 15.5633 28.4003C15.2907 28.4979 14.9543 28.5466 14.5541 28.5466H14.0552V30.4974H12.8923V25.0128H14.6442ZM14.5842 25.9657H14.0552V27.5938H14.4378C14.6554 27.5938 14.8443 27.565 15.0043 27.5075C15.1644 27.45 15.2882 27.3599 15.3757 27.2374C15.4632 27.1148 15.507 26.9573 15.507 26.7647C15.507 26.4946 15.432 26.2945 15.2819 26.1645C15.1319 26.0319 14.8993 25.9657 14.5842 25.9657ZM19.8324 30.4974H18.6694V25.9807H17.1801V25.0128H21.3217V25.9807H19.8324V30.4974ZM26.5999 30.4974H25.2719L23.9964 28.4228L22.721 30.4974H21.4755L23.2949 27.6688L21.5918 25.0128H22.8748L24.0565 26.986L25.2157 25.0128H26.4686L24.7467 27.7326L26.5999 30.4974Z\" fill=\"white\"/>\n<circle cx=\"22.0045\" cy=\"15.0207\" r=\"6.286\" fill=\"#FB8857\"/>\n<path d=\"M22.006 8.73542C25.4777 8.73543 28.2921 11.5499 28.2921 15.0216H22.006V8.73542Z\" fill=\"#FFDECC\"/>\n</g>\n<defs>\n<filter id=\"filter0_d_14497_6\" x=\"0\" y=\"1.19209e-07\" width=\"41.2162\" height=\"42.6128\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n<feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/>\n<feOffset/>\n<feGaussianBlur stdDeviation=\"2.97032\"/>\n<feComposite in2=\"hardAlpha\" operator=\"out\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.0509804 0 0 0 0 0.152941 0 0 0 0 0.337255 0 0 0 0.16 0\"/>\n<feBlend mode=\"normal\" in2=\"BackgroundImageFix\" result=\"effect1_dropShadow_14497_6\"/>\n<feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"effect1_dropShadow_14497_6\" result=\"shape\"/>\n</filter>\n<filter id=\"filter1_ii_14497_6\" x=\"8.76616\" y=\"5.94063\" width=\"27.1763\" height=\"31.3985\" filterUnits=\"userSpaceOnUse\" color-interpolation-filters=\"sRGB\">\n<feFlood flood-opacity=\"0\" result=\"BackgroundImageFix\"/>\n<feBlend mode=\"normal\" in=\"SourceGraphic\" in2=\"BackgroundImageFix\" result=\"shape\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/>\n<feOffset dx=\"-0.666918\" dy=\"0.666918\"/>\n<feGaussianBlur stdDeviation=\"0.400151\"/>\n<feComposite in2=\"hardAlpha\" operator=\"arithmetic\" k2=\"-1\" k3=\"1\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0\"/>\n<feBlend mode=\"normal\" in2=\"shape\" result=\"effect1_innerShadow_14497_6\"/>\n<feColorMatrix in=\"SourceAlpha\" type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0\" result=\"hardAlpha\"/>\n<feOffset dx=\"0.666918\"/>\n<feGaussianBlur stdDeviation=\"1.33384\"/>\n<feComposite in2=\"hardAlpha\" operator=\"arithmetic\" k2=\"-1\" k3=\"1\"/>\n<feColorMatrix type=\"matrix\" values=\"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0\"/>\n<feBlend mode=\"normal\" in2=\"effect1_innerShadow_14497_6\" result=\"effect2_innerShadow_14497_6\"/>\n</filter>\n</defs>\n</svg>";
