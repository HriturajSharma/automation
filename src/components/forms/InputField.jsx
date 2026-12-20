
function InputField({
  label,
  name,
  register,
  error,
  type = 'text',
  placeholder,
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        {...props}
        className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />

      {error && (
        <p className="text-xs text-red-500">
          {error.message}
        </p>
      )}
    </div>
  )
}

export default InputField
