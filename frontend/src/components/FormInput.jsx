import React from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

export default function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  touched,
  required = false,
  disabled = false,
  className = '',
  // allow passing other native input props
  ...rest
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            // ensure onChange is called and provide helpful debug info in browser console
            try {
              // small debug to aid troubleshooting when inputs appear non-editable
              // eslint-disable-next-line no-console
              console.debug('FormInput onChange', { name, value: e.target.value })
              if (typeof onChange === 'function') onChange(e)
            } catch (err) {
              // log errors to aid debugging but do not throw
              // eslint-disable-next-line no-console
              console.error('FormInput onChange handler error', err)
            }
          }}
          disabled={disabled}
          className={`
            w-full px-4 py-2 rounded-lg border-2 transition pointer-events-auto
            ${error && touched ? 'border-red-500 bg-red-50' : 'border-gray-200 hover:border-gray-300 focus:border-blue-500'}
            ${value && touched && !error ? 'border-green-500 bg-green-50' : ''}
            focus:outline-none focus:ring-0
            disabled:bg-gray-100 disabled:text-gray-500
            ${className}
          `}
          {...rest}
        />
        {error && touched && (
          <AlertCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-red-500 w-5 h-5" />
        )}
        {value && touched && !error && (
          <CheckCircle className="absolute right-3 top-1/2 transform -translate-y-1/2 text-green-500 w-5 h-5" />
        )}
      </div>
      {error && touched && (
        <p className="text-sm text-red-600 mt-1">{error}</p>
      )}
    </div>
  )
}
