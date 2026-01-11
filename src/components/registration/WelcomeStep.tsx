import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Mail, Lock, AtSign } from "lucide-react";

interface WelcomeStepProps {
    fullName: string;
    phoneNumber: string;
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
    onFullNameChange: (value: string) => void;
    onPhoneNumberChange: (value: string) => void;
    onEmailChange: (value: string) => void;
    onUsernameChange: (value: string) => void;
    onPasswordChange: (value: string) => void;
    onConfirmPasswordChange: (value: string) => void;
}

const WelcomeStep = ({
    fullName,
    phoneNumber,
    email,
    username,
    password,
    confirmPassword,
    onFullNameChange,
    onPhoneNumberChange,
    onEmailChange,
    onUsernameChange,
    onPasswordChange,
    onConfirmPasswordChange,
}: WelcomeStepProps) => {
    const passwordsMatch = password === confirmPassword || confirmPassword === "";
    const passwordValid = password.length >= 6 || password === "";
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email === "";

    return (
        <div className="space-y-6">
            <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <User className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-1">
                    Create Your Account
                </h2>
                <p className="text-muted-foreground text-sm">
                    Set up your login credentials and profile
                </p>
            </div>

            <div className="space-y-4">
                {/* Email */}
                <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-medium">
                        Email Address
                    </Label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => onEmailChange(e.target.value)}
                            className={`pl-10 h-11 ${!emailValid ? "border-destructive" : ""}`}
                        />
                    </div>
                    {!emailValid && (
                        <p className="text-xs text-destructive">Please enter a valid email</p>
                    )}
                </div>

                {/* Username */}
                <div className="space-y-1.5">
                    <Label htmlFor="username" className="text-sm font-medium">
                        Username
                    </Label>
                    <div className="relative">
                        <AtSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            id="username"
                            type="text"
                            placeholder="Choose a username"
                            value={username}
                            onChange={(e) => onUsernameChange(e.target.value)}
                            className="pl-10 h-11"
                        />
                    </div>
                </div>

                {/* Password Row */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="password" className="text-sm font-medium">
                            Password
                        </Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                id="password"
                                type="password"
                                placeholder="Min 6 chars"
                                value={password}
                                onChange={(e) => onPasswordChange(e.target.value)}
                                className={`pl-10 h-11 ${!passwordValid ? "border-destructive" : ""}`}
                            />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor="confirmPassword" className="text-sm font-medium">
                            Confirm
                        </Label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                id="confirmPassword"
                                type="password"
                                placeholder="Repeat"
                                value={confirmPassword}
                                onChange={(e) => onConfirmPasswordChange(e.target.value)}
                                className={`pl-10 h-11 ${!passwordsMatch ? "border-destructive" : ""}`}
                            />
                        </div>
                    </div>
                </div>
                {!passwordValid && (
                    <p className="text-xs text-destructive">Password must be at least 6 characters</p>
                )}
                {!passwordsMatch && (
                    <p className="text-xs text-destructive">Passwords do not match</p>
                )}

                {/* Full Name */}
                <div className="space-y-1.5">
                    <Label htmlFor="fullName" className="text-sm font-medium">
                        Full Name
                    </Label>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            id="fullName"
                            type="text"
                            placeholder="Enter your full name"
                            value={fullName}
                            onChange={(e) => onFullNameChange(e.target.value)}
                            className="pl-10 h-11"
                        />
                    </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                    <Label htmlFor="phoneNumber" className="text-sm font-medium">
                        Phone Number
                    </Label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                            id="phoneNumber"
                            type="tel"
                            placeholder="+263 7X XXX XXXX"
                            value={phoneNumber}
                            onChange={(e) => onPhoneNumberChange(e.target.value)}
                            className="pl-10 h-11"
                        />
                    </div>
                    <p className="text-xs text-muted-foreground">
                        For SMS weather alerts
                    </p>
                </div>
            </div>
        </div>
    );
};

export default WelcomeStep;

