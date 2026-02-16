import { FormField } from "../shared/models/form-config.model";

export const LOGIN_FORM_CONFIG: FormField[] = [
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
      icon: 'pi pi-user',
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
      minLength: 9
    },
    props: {
      placeholder: 'Enter secure password',
      icon: 'pi pi-lock',
      styleClass: 'w-full'
    },
    colSpan: 12
  },
  {
    key: 'role',
    label: 'Select Role',
    type: 'dropdown',
    required: true,
    validation: {
      required: true,
    },
    options: [
      { label: 'Admin', value: 'admin' },
      { label: 'User', value: 'user' }
    ],

    props: {
      styleClass: 'w-full',
      multiselect: true,
      placeholder: 'Select Roles'
    },
    colSpan: 12
  },
  {
    key: 'rememberMe',
    label: '',
    type: 'checkbox',
    colSpan: 12,
    props: {
      label: 'Remember me on this device'
    }
  }
];