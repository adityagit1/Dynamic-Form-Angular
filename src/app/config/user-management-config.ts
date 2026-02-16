import { FormField } from "../shared/models/form-config.model";

export const USER_MANAGEMENT_CONFIG: FormField[] = [
    {
        key: 'serviceName',
        label: 'Service Name',
        type: 'text',
        required: true,
        validation: { required: true },
        colSpan: 4
    },
    {
        key: 'status',
        label: 'Status',
        type: 'dropdown',
        required: true,
        options: [
            { label: 'Review', value: 'review' },
            { label: 'Complete', value: 'complete' },
            { label: 'Rejected', value: 'rejected' }
        ],
        colSpan: 4
    },
    {
        key: 'description',
        label: 'Description',
        type: 'text',
        colSpan: 4
    }
];
