import CustomLiquidButton from '@/common/LiquidButton'
import { HttpPost } from '@/helper/api'
import { zodResolver } from '@hookform/resolvers/zod'
import PrecisionManufacturingIcon from '@mui/icons-material/PrecisionManufacturing'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

import {
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkle,
  Sparkles,
  User
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

function AuthPage ({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)

  const schema = useMemo(() => {
    return z
      .object({
        name:
          mode === 'signup'
            ? z.string().min(3, 'Name must be at least 3 characters')
            : z.string().optional(),

        email: z.string().email('Enter a valid email address'),

        password: z.string().min(8, 'Password must be at least 8 characters'),

        confirmPassword:
          mode === 'signup'
            ? z.string().min(1, 'Confirm your password')
            : z.string().optional()
      })
      .superRefine((data, ctx) => {
        if (mode === 'signup' && data.password !== data.confirmPassword) {
          ctx.addIssue({
            code: 'custom',
            path: ['confirmPassword'],
            message: 'Passwords do not match'
          })
        }
      })
  }, [mode])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  })

  const switchMode = newMode => {
    setMode(newMode)
    setShowPassword(false)
    reset()
  }
  const [resData, setResData] = useState('')
  console.log("resData####",resData)
  const onSubmit = async data => {
    console.log(`${mode} data:`, data)
    let res = await HttpPost('/login', data)
    console.log('res____________', res)
    setResData(res)
    // Connect your backend API here
    onLogin?.()
  }

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-11 pr-11 text-sm text-slate-800 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10'

  return (
    <div className='flex min-h-dvh w-full items-center justify-center bg-white'>
      <div className='grid min-h-dvh w-full overflow-hidden bg-white md:grid-cols-[60%_40%]'>
        {/* LEFT DESIGN PANEL */}
        <div className='relative hidden flex-col justify-between overflow-hidden bg-[#101828] px-12 py-9 text-white md:flex'>
          <div className='absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/30 blur-3xl' />

          <div className='absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl' />

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            <PrecisionManufacturingIcon className={'text-2xl'} />
            <Typography
              component='span'
              sx={{
                fontWeight: 700,
                fontSize: 24,
                fontStretch: '50%',
                whiteSpace: 'nowrap'
              }}
            >
              Automation
            </Typography>
          </Box>

          <div className='relative z-10 space-y-6'>
            <div className='inline-flex rounded-full items-center gap-2 border border-white/15 bg-white/10 px-4 py-2 text-xs text-blue-200'>
              <Sparkle
                className='animate-[spin_3s_linear_infinite]'
                size={20}
                strokeWidth={1}
              />{' '}
              Your workspace, simplified
            </div>

            <h1 className='text-6xl font-semibold leading-tight'>
              Manage your work.
              <br />
              <span className='text-blue-400'>Achieve more.</span>
            </h1>

            <p className='max-w-sm text-sm leading-7 text-slate-300'>
              Bring your team, projects and workflow together in one beautiful
              workspace.
            </p>

            <div className='flex -space-x-3 pt-3'>
              {['Felix', 'Aneka', 'Oliver', 'Zoe'].map(name => (
                <img
                  key={name}
                  src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${name}`}
                  alt={name}
                  className='h-11 w-11 rounded-full border-2 border-[#101828] bg-white'
                />
              ))}

              <div className='flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#101828] bg-blue-600 text-xs font-semibold'>
                +8
              </div>
            </div>
          </div>

          <p className='relative z-10 text-xs text-slate-400'>
            © 2026 Automation Workspace. All rights reserved.
          </p>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className='flex items-center justify-center px-6 py-10 sm:px-12 lg:px-16'>
          <div className='w-full max-w-md'>
            <div className='mb-8'>
              <div className='mb-5 inline-flex rounded-xl bg-blue-50 p-3 text-blue-600 md:hidden'>
                <Sparkles size={24} />
              </div>

              <h2 className='text-3xl font-bold tracking-tight text-slate-900'>
                {mode === 'login' ? 'Welcome back!' : 'Create account'}
              </h2>

              <p className='mt-2 text-sm text-slate-500'>
                {mode === 'login'
                  ? 'Enter your details to access your workspace.'
                  : 'Start building something amazing today.'}
              </p>
            </div>

            {/* MODE SWITCH */}
            <div className='mb-7 grid grid-cols-2 rounded-xl bg-slate-100 p-1'>
              <button
                type='button'
                onClick={() => switchMode('login')}
                className={`rounded-lg py-2.5 text-sm font-medium transition-all duration-300 ${
                  mode === 'login'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Login
              </button>

              <button
                type='button'
                onClick={() => switchMode('signup')}
                className={`rounded-lg py-2.5 text-sm font-medium transition-all duration-300 ${
                  mode === 'signup'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
              {/* NAME */}
              {mode === 'signup' && (
                <div className='space-y-1.5'>
                  <label className='text-sm font-medium text-slate-700'>
                    Full Name
                  </label>

                  <div className='relative'>
                    <User
                      className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400'
                      size={18}
                    />

                    <input
                      {...register('name')}
                      placeholder='John Doe'
                      className={inputClass}
                    />
                  </div>

                  {errors.name && (
                    <p className='text-xs text-red-500'>
                      {errors.name.message}
                    </p>
                  )}
                </div>
              )}

              {/* EMAIL */}
              <div className='space-y-1.5'>
                <label className='text-sm font-medium text-slate-700'>
                  Email Address
                </label>

                <div className='relative'>
                  <Mail
                    className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400'
                    size={18}
                  />

                  <input
                    {...register('email')}
                    type='email'
                    placeholder='name@example.com'
                    className={inputClass}
                  />
                </div>

                {errors.email && (
                  <p className='text-xs text-red-500'>{errors.email.message}</p>
                )}
              </div>

              {/* PASSWORD */}
              <div className='space-y-1.5'>
                <label className='text-sm font-medium text-slate-700'>
                  Password
                </label>

                <div className='relative'>
                  <Lock
                    className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400'
                    size={18}
                  />

                  <input
                    {...register('password')}
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
                    className={inputClass}
                  />

                  <button
                    type='button'
                    onClick={() => setShowPassword(!showPassword)}
                    className='absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700'
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {errors.password && (
                  <p className='text-xs text-red-500'>
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* CONFIRM PASSWORD */}
              {mode === 'signup' && (
                <div className='space-y-1.5'>
                  <label className='text-sm font-medium text-slate-700'>
                    Confirm Password
                  </label>

                  <div className='relative'>
                    <Lock
                      className='absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400'
                      size={18}
                    />

                    <input
                      {...register('confirmPassword')}
                      type='password'
                      placeholder='Confirm your password'
                      className={inputClass}
                    />
                  </div>

                  {errors.confirmPassword && (
                    <p className='text-xs text-red-500'>
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              )}

              {/* FORGOT PASSWORD */}
              {mode === 'login' && (
                <div className='flex justify-end'>
                  <button
                    type='button'
                    className='text-xs font-semibold text-blue-600 hover:text-blue-700'
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* SUBMIT BUTTON */}
              {/* <button
                type='submit'
                disabled={isSubmitting}
                className='group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-[0.98] disabled:opacity-60'
              >
                <span>
                  {isSubmitting
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Login to Workspace'
                    : 'Create Account'}
                </span>

                {!isSubmitting && (
                  <ArrowRight
                    size={17}
                    className='transition-transform duration-300 group-hover:translate-x-1'
                  />
                )}
              </button> */}
              <CustomLiquidButton
                variant='primary'
                size='lg'
                type='submit'
                disabled={isSubmitting}
                className='group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-[0.98] disabled:opacity-60'
              >
                <span>
                  {isSubmitting
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Login to Workspace'
                    : 'Create Account'}
                </span>

                {!isSubmitting && (
                  <ArrowRight
                    size={17}
                    className='transition-transform duration-300 group-hover:translate-x-1'
                  />
                )}
              </CustomLiquidButton>
            </form>

            <p className='mt-7 text-center text-sm text-slate-500'>
              {mode === 'login'
                ? "Don't have an account? "
                : 'Already have an account? '}

              <CustomLiquidButton
                variant='link'
                size='sm'
                onClick={() =>
                  switchMode(mode === 'login' ? 'signup' : 'login')
                }
                className='font-semibold text-blue-600 hover:text-blue-700'
              >
                {mode === 'login' ? 'Sign up' : 'Login'}
              </CustomLiquidButton>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthPage
