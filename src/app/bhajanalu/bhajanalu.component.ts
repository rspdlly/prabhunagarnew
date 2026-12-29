import { Component } from '@angular/core';

@Component({
    selector: 'app-bhajanalu',
    templateUrl: './bhajanalu.component.html',
    styleUrls: ['./bhajanalu.component.css'],
    standalone: false
})
export class BhajanaluComponent {
    openPdf(pdfUrl: string): void {
        const pdfUrlWithViewer = `${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`;
        window.location.assign(pdfUrlWithViewer);
    }
}
