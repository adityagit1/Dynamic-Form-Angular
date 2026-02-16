import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
    selector: 'app-dynamic-table',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, TooltipModule],
    templateUrl: './dynamic-table.html',
    styleUrl: './dynamic-table.css'
})
export class DynamicTableComponent {
    @Input() data: any[] = [];
    @Input() columns: any[] = [];
    @Input() actions: any[] = [];

    // Pagination inputs
    @Input() totalRecords: number = 0;
    @Input() loading: boolean = false;
    @Input() lazy: boolean = false; // If true, handle standard API pagination
    @Input() rows: number = 10;
    @Input() rowsPerPageOptions: number[] = [5, 10, 20, 50];

    @Output() onLazyLoad = new EventEmitter<any>();
    @Output() onAction = new EventEmitter<{ action: string, row: any }>();

    // Helper to get nested properties if field is 'user.name'
    getFieldValue(row: any, field: string): any {
        if (!field.includes('.')) return row[field];
        return field.split('.').reduce((obj, key) => obj?.[key], row);
    }

    handleLazyLoad(event: any) {
        this.onLazyLoad.emit(event);
    }

    handleAction(actionName: string, row: any) {
        this.onAction.emit({ action: actionName, row });
    }
}
