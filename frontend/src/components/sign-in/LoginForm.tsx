'use client';
import React, { useState } from 'react';
import { Input, Label, Button } from '@/components/common';
import { useLogin } from '@/hooks/mutations/useLogin';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { SeparatorWithText } from '../common/separator';
import { useAuth } from '@/lib/authContext';

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const { login } = useAuth();
  const router = useRouter();

  const { mutate, isPending, isError, error } = useLogin({
    onSuccess: (data) => {
      if (data.access_token) {
        // Update auth context with both tokens
        login(data.access_token, data.refresh_token);
        // Redirect to dashboard
        router.push('/dashboard');
      } else {
        console.error('Không tìm thấy access_token trong phản hồi');
      }
    },
    onError: (err) => {
      console.error('Login failed:', error);
      // If login fails, stay on sign-in page
    },
  });

  const validateForm = () => {
    const newErrors: { username?: string; password?: string } = {};

    // Kiểm tra username
    if (!username) {
      newErrors.username = 'Username không được để trống';
    } else if (username.length < 3) {
      newErrors.username = 'Username phải có ít nhất 3 ký tự';
    }

    // Kiểm tra password
    if (!password) {
      newErrors.password = 'Password không được để trống';
    } 
    // else if (password.length < 6) {
    //   newErrors.password = 'Password phải có ít nhất 6 ký tự';
    // }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Trả về true nếu không có lỗi
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      mutate({ username, password });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-muted-foreground">
          Enter your credentials to access your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setErrors((prev) => ({ ...prev, username: undefined }));
            }}
            disabled={isPending}
            className={errors.username ? 'border-red-500' : ''}
          />
          {errors.username && (
            <p className="text-sm text-red-500">{errors.username}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((prev) => ({ ...prev, password: undefined }));
              }}
              disabled={isPending}
              className={`pr-10 ${errors.password ? 'border-red-500' : ''}`}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-transparent"
              disabled={isPending}
            >
              {showPassword ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            </Button>
          </div>
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        {isError && (
          <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-200 rounded-md">
            {error instanceof Error ? error.message : 'Đăng nhập thất bại'}
          </div>
        )}

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
              Signing in...
            </>
          ) : (
            'Sign In'
          )}
        </Button>
      </form>

      <SeparatorWithText text="Or continue with" />
    </div>
  );
};

export { LoginForm };