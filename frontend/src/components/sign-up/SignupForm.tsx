'use client';
import * as React from 'react';
import { Input, Label } from '@/components/common';
import Form from 'next/form';
import { useSignup } from '@/hooks/mutations/useSignup';
import { useRouter } from 'next/navigation';


const SignupForm = () => {
    const router = useRouter();
    const [formData, setFormData] = React.useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = React.useState<string | null>(null);
    const [successMessage, setSuccessMessage] = React.useState<string | null>(null);

    const signupMutation = useSignup({
        onSuccess: (data) => {
            console.log('Signup successful:', data);
            // Hiển thị thông báo thành công
            setSuccessMessage('Đăng ký thành công! Vui lòng đăng nhập để tiếp tục.');
            setError(null);
            
            // Clear form data
            setFormData({
                username: '',
                email: '',
                password: '',
                confirmPassword: ''
            });
            
            // Chuyển hướng đến trang đăng nhập sau 2 giây
            setTimeout(() => {
                router.push('/sign-in');
            }, 2000);
        },
        onError: (error: any) => {
            console.error('Signup failed:', error);
            setError(error?.message || 'Đăng ký thất bại. Vui lòng thử lại.');
            setSuccessMessage(null);
        }
    });

    // Real-time validation when either password field changes
    React.useEffect(() => {
        if (formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
        } else {
            setError(null);
        }
    }, [formData.password, formData.confirmPassword]);

    // Handle input changes
    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    // Handle form submission
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Clear previous errors
        setError(null);

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate required fields
        if (!formData.username || !formData.email || !formData.password) {
            setError('Please fill in all required fields');
            return;
        }

        // Submit the form
        signupMutation.mutate({
            username: formData.username,
            email: formData.email,
            password: formData.password
        });
    };

    return (
        <div>
            {/* Form */}
            <Form action="#" onSubmit={handleSubmit} className="mt-4">
                <Label htmlFor="username">Username</Label>
                <div className="mb-4">
                    <Input
                        id="username"
                        type="text"
                        placeholder="Username"
                        className="w-full"
                        value={formData.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        required
                    />
                </div>

                {/* E-mail Field */}
                <div className="mb-4">
                    <Label htmlFor="email">E-mail</Label>
                    <Input
                        id="email"
                        type="email"
                        placeholder="E-mail"
                        className="w-full"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                    />
                </div>

                <div className="mb-4">
                    <Label htmlFor="password" >
                        Password <span className="text-red-500">*</span>
                    </Label>
                    <Input
                        id="password"
                        type="password"
                        placeholder="Password"
                        className="w-full"
                        value={formData.password}
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        required
                    />
                </div>
                <div className="mb-4">
                    <Label htmlFor="confirm-password" >
                        Confirm password <span className="text-red-500">*</span>
                    </Label>
                    <Input
                        id="confirm-password"
                        type="password"
                        placeholder="Confirm Password"
                        className="w-full"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                        required
                    />
                </div>
                
                {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
                {successMessage && <p className="text-green-500 text-sm mb-4">{successMessage}</p>}
                
                <div className="mb-4">
                    <button
                        type="submit"
                        className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={signupMutation.isPending}
                    >
                        {signupMutation.isPending ? 'Đang đăng ký...' : 'Đăng ký'}
                    </button>
                </div>
            </Form>
        </div>
    );
};

export { SignupForm };