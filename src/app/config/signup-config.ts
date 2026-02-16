import { FormField } from "../shared/models/form-config.model";

export const SIGNUP_FORM_CONFIG: FormField[] = [
    {
        key: 'fullName',
        label: 'Full Name',
        type: 'text',
        required: true,
        validation: {
            required: true,
            minLength: 2
        },
        props: {
            placeholder: 'Enter your full name',
            icon: 'pi pi-user',
            styleClass: 'w-full'
        },
        colSpan: 12
    },
    {
        key: 'email',
        label: 'Email Address',
        type: 'text',
        required: true,
        validation: {
            required: true,
            email: true
        },
        props: {
            placeholder: 'Enter your email',
            icon: 'pi pi-envelope',
            styleClass: 'w-full'
        },
        colSpan: 12
    },
    {
        key: 'password',
        label: 'Password',
        type: 'password',
        required: true,
        validation: {
            required: true,
            minLength: 6
        },
        props: {
            placeholder: 'Create a password',
            icon: 'pi pi-lock',
            styleClass: 'w-full'
        },
        colSpan: 12
    },
    {
        key: 'confirmPassword',
        label: 'Confirm Password',
        type: 'password',
        required: true,
        validation: {
            required: true,
            minLength: 6
        },
        props: {
            placeholder: 'Confirm password',
            icon: 'pi pi-lock',
            styleClass: 'w-full'
        },
        colSpan: 12
    },
    {
        key: 'dob',
        label: 'Date of Birth',
        type: 'date',
        required: true,
        validation: {
            required: true
        },
        props: {
            placeholder: 'Select your date of birth',
            styleClass: 'w-full'
        },
        colSpan: 6
    },
    {
        key: 'gender',
        label: 'Gender',
        type: 'radio',
        required: true,
        options: [
            { label: 'Male', value: 'male' },
            { label: 'Female', value: 'female' },
            { label: 'Other', value: 'other' }
        ],
        validation: {
            required: true
        },
        colSpan: 6
    }
];
